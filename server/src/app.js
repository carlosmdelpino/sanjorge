const express = require('express');
const { validateProject, validateInputs } = require('./validation');
const { calculateWorkbook } = require('./workbook');
const { createProposal } = require('./proposal');

function createApp(pool, template, proposalTemplate) {
  const app = express();
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/projects', async (_req, res, next) => {
    try {
      const { rows } = await pool.query(
        'SELECT id::text, name, client_name AS "clientName", created_at AS "createdAt" FROM projects ORDER BY id DESC'
      );
      res.json(rows);
    } catch (error) { next(error); }
  });

  app.post('/api/projects', async (req, res, next) => {
    let project;
    try { project = validateProject(req.body); }
    catch (error) { return res.status(400).json({ error: error.message }); }
    try {
      const { rows } = await pool.query(
        'INSERT INTO projects (name, client_name) VALUES ($1, $2) RETURNING id::text, name, client_name AS "clientName", created_at AS "createdAt"',
        [project.name, project.clientName]
      );
      res.status(201).json(rows[0]);
    } catch (error) { next(error); }
  });

  app.get('/api/projects/:id/versions', async (req, res, next) => {
    if (!/^[1-9]\d{0,14}$/.test(req.params.id)) return res.status(400).json({ error: 'ID inválido' });
    try {
      const project = await pool.query('SELECT id FROM projects WHERE id = $1', [req.params.id]);
      if (!project.rowCount) return res.status(404).json({ error: 'Proyecto no encontrado' });
      const { rows } = await pool.query(
        `SELECT v.id::text, v.version, v.inputs, v.created_at AS "createdAt", d.summary
         FROM quotation_versions v LEFT JOIN quotation_documents d ON d.version_id = v.id
         WHERE v.project_id = $1 ORDER BY v.version DESC`,
        [req.params.id]
      );
      res.json(rows);
    } catch (error) { next(error); }
  });

  app.post('/api/projects/:id/versions', async (req, res, next) => {
    if (!/^[1-9]\d{0,14}$/.test(req.params.id)) return res.status(400).json({ error: 'ID inválido' });
    let inputs;
    try { inputs = validateInputs(req.body); }
    catch (error) { return res.status(400).json({ error: error.message }); }
    let client;
    try {
      client = await pool.connect();
      await client.query('BEGIN');
      const project = await client.query('SELECT id, name, client_name FROM projects WHERE id = $1 FOR UPDATE', [req.params.id]);
      if (!project.rowCount) {
        await client.query('ROLLBACK');
        return res.status(404).json({ error: 'Proyecto no encontrado' });
      }
      const document = await calculateWorkbook(template, inputs, project.rows[0].client_name);
      const { rows } = await client.query(
        `INSERT INTO quotation_versions (project_id, version, inputs)
         SELECT $1, COALESCE(MAX(version), 0) + 1, $2::jsonb FROM quotation_versions WHERE project_id = $1
         RETURNING id::text, version, inputs, created_at AS "createdAt"`,
        [req.params.id, JSON.stringify(inputs)]
      );
      const proposal = createProposal(proposalTemplate,
        { name: project.rows[0].name, clientName: project.rows[0].client_name },
        { version: rows[0].version, inputs, summary: document.summary });
      await client.query(
        'INSERT INTO quotation_documents (version_id, workbook, summary, proposal) VALUES ($1, $2, $3::jsonb, $4)',
        [rows[0].id, document.workbook, JSON.stringify(document.summary), proposal]
      );
      await client.query('COMMIT');
      res.status(201).json({ ...rows[0], summary: document.summary });
    } catch (error) {
      if (client) {
        try { await client.query('ROLLBACK'); } catch (rollbackError) { console.error('Rollback failed:', rollbackError); }
      }
      next(error);
    } finally { if (client) client.release(); }
  });

  app.get('/api/projects/:id/versions/:versionId/workbook', async (req, res, next) => {
    if (![req.params.id, req.params.versionId].every((id) => /^[1-9]\d{0,14}$/.test(id))) {
      return res.status(400).json({ error: 'ID inválido' });
    }
    try {
      const { rows } = await pool.query(
        `SELECT d.workbook FROM quotation_documents d
         JOIN quotation_versions v ON v.id = d.version_id WHERE v.project_id = $1 AND v.id = $2`,
        [req.params.id, req.params.versionId]
      );
      if (!rows.length) return res.status(404).json({ error: 'Excel no disponible para esta versión' });
      res.set('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.set('Content-Disposition', `attachment; filename="cotizacion-${req.params.id}-${req.params.versionId}.xlsx"`);
      res.send(rows[0].workbook);
    } catch (error) { next(error); }
  });

  app.get('/api/projects/:id/versions/:versionId/proposal', async (req, res, next) => {
    if (![req.params.id, req.params.versionId].every((id) => /^[1-9]\d{0,14}$/.test(id))) {
      return res.status(400).json({ error: 'ID inválido' });
    }
    try {
      const { rows } = await pool.query(
        `SELECT d.proposal, d.summary, v.inputs, v.version, p.name, p.client_name
         FROM quotation_documents d JOIN quotation_versions v ON v.id = d.version_id
         JOIN projects p ON p.id = v.project_id WHERE p.id = $1 AND v.id = $2`,
        [req.params.id, req.params.versionId]
      );
      if (!rows.length) return res.status(404).json({ error: 'Propuesta no disponible para esta versión' });
      const record = rows[0];
      let proposal = record.proposal;
      if (!proposal) {
        const generated = createProposal(proposalTemplate,
          { name: record.name, clientName: record.client_name },
          { version: record.version, inputs: record.inputs, summary: record.summary });
        const saved = await pool.query(
          `UPDATE quotation_documents SET proposal = COALESCE(proposal, $1)
           WHERE version_id = $2 RETURNING proposal`, [generated, req.params.versionId]
        );
        if (!saved.rowCount) return res.status(404).json({ error: 'Propuesta no disponible para esta versión' });
        proposal = saved.rows[0].proposal;
      }
      res.set('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
      res.set('Content-Disposition', `attachment; filename="propuesta-borrador-${req.params.id}-${req.params.versionId}.docx"`);
      res.send(proposal);
    } catch (error) { next(error); }
  });

  app.use((error, _req, res, _next) => {
    console.error(error);
    if (error.status === 400) return res.status(400).json({ error: 'JSON inválido' });
    res.status(500).json({ error: 'Error interno del servidor' });
  });
  return app;
}

module.exports = { createApp };
