const { Pool } = require('pg');
const { createApp } = require('./app');
const fs = require('node:fs/promises');

if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required');
if (!process.env.WORKBOOK_PATH) throw new Error('WORKBOOK_PATH is required');
if (!process.env.PROPOSAL_PATH) throw new Error('PROPOSAL_PATH is required');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
pool.on('error', (error) => console.error('Unexpected database error:', error));
async function start() {
  const [template, proposalTemplate] = await Promise.all([
    fs.readFile(process.env.WORKBOOK_PATH),
    fs.readFile(process.env.PROPOSAL_PATH),
  ]);
  await pool.query(`CREATE TABLE IF NOT EXISTS quotation_documents (
    version_id bigint PRIMARY KEY REFERENCES quotation_versions(id),
    workbook bytea NOT NULL,
    summary jsonb NOT NULL
  )`);
  await pool.query('ALTER TABLE quotation_documents ADD COLUMN IF NOT EXISTS proposal bytea');
  createApp(pool, template, proposalTemplate).listen(Number(process.env.PORT || 3001), '0.0.0.0', () => {
    console.log('API listening');
  });
}
start().catch((error) => { console.error('Startup failed:', error); process.exitCode = 1; pool.end(); });
