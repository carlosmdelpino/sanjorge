import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const fields = [
  ['length', 'Largo del túnel (m)', 'any'],
  ['spacing', 'Distancia entre patas (m)', 'any'],
  ['tunnels', 'Número de túneles', 'any'],
  ['plots', 'Número de parcelas', '1'],
  ['width', 'Ancho del túnel (m)', 'any'],
  ['materialArea', 'Superficie para material, celda D9 (m²)', 'any'],
  ['margin', 'Beneficio general, celda D2 (%)', 'any'],
];

const widths = [4.5, 5.5, 6, 6.5, 6.6, 7.2, 7.5, 8, 8.5, 9, 9.5, 9.6, 10];
const componentNames = [
  'Estructura: arco, pata, puntal y estaca', 'Pata pintada Magneli', 'Refuerzo lateral',
  'Refuerzo cenital', 'Plástico', 'Cuerda', 'Omega perimetral con reductor',
  'Omega perimetral sin reductor', 'Omega solo perfil', 'Puerta frontal con plástico',
  'Canal galvanizado desagüe', 'Accesorios', 'Doblado de arcos en destino',
];
const defaultComponents = [true, true, true, true, true, true, false, false, false, false, false, true, true];
const currency = (value) => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(value);

async function request(path, options) {
  const response = await fetch(path, options);
  const body = await response.json();
  if (!response.ok) throw new Error(body.error || 'Error de comunicación');
  return body;
}

function App() {
  const [projects, setProjects] = useState([]);
  const [selected, setSelected] = useState(null);
  const [versions, setVersions] = useState([]);
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [clientName, setClientName] = useState('');
  const [inputs, setInputs] = useState({ length: '', spacing: '', tunnels: '', plots: '', width: '', materialArea: '', margin: '' });
  const [components, setComponents] = useState(defaultComponents);
  const [loadingVersions, setLoadingVersions] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => { request('/api/projects').then(setProjects).catch((e) => setError(e.message)); }, []);
  useEffect(() => {
    setVersions([]);
    if (!selected) return;
    let active = true;
    setLoadingVersions(true);
    request(`/api/projects/${selected.id}/versions`)
      .then((data) => { if (active) setVersions(data); })
      .catch((e) => { if (active) setError(e.message); })
      .finally(() => { if (active) setLoadingVersions(false); });
    return () => { active = false; };
  }, [selected]);

  async function createProject(event) {
    event.preventDefault();
    setBusy(true); setError('');
    try {
      const project = await request('/api/projects', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, clientName }),
      });
      setProjects((current) => [project, ...current]); setSelected(project);
      setName(''); setClientName('');
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }

  async function createVersion(event) {
    event.preventDefault();
    setBusy(true); setError('');
    try {
      const data = Object.fromEntries(Object.entries(inputs).map(([key, value]) => [key, Number(value)]));
      data.margin /= 100;
      data.components = components;
      const version = await request(`/api/projects/${selected.id}/versions`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
      });
      setVersions((current) => [version, ...current]);
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }

  return <main>
    <header><p className="eyebrow">SAN JORGE · POC LOCAL</p><h1>Proyectos de macrotúneles</h1>
      <p>Gestiona proyectos y guarda versiones de los datos iniciales.</p></header>
    <p className="notice">POC: se utiliza la plantilla original y sus precios y configuraciones fijos. El campo D9 y algunos beneficios tienen reglas propias del Excel. Revisa los resultados antes de usarlos comercialmente; el libro incluye también datos históricos de la plantilla.</p>
    {error && <p className="error" role="alert">{error}</p>}
    <div className="layout">
      <section><h2>Nuevo proyecto</h2><form onSubmit={createProject}>
        <label>Proyecto<input required maxLength="200" value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label>Cliente<input required maxLength="200" value={clientName} onChange={(e) => setClientName(e.target.value)} /></label>
        <button disabled={busy}>Crear proyecto</button>
      </form><h2>Proyectos</h2>
        {projects.length === 0 && <p>No hay proyectos todavía.</p>}
        <ul className="projects">{projects.map((p) => <li key={p.id}><button className={selected?.id === p.id ? 'selected' : 'project'} onClick={() => setSelected(p)}>
          <strong>{p.name}</strong><span>{p.clientName}</span></button></li>)}</ul>
      </section>
      <section>{selected ? <><h2>{selected.name}</h2><p>Cliente: {selected.clientName}</p>
        <h3>Nueva versión</h3><p>Tipo y configuración: los de la plantilla original (sin Top Berries). El beneficio general no modifica los porcentajes independientes de plástico, cuerda y mallas.</p><form onSubmit={createVersion}>
          <div className="fields">{fields.map(([key, label, step]) => <label key={key}>{label}
            {key === 'width' ? <select required value={inputs[key]} onChange={(e) => setInputs({ ...inputs, [key]: e.target.value })}>
              <option value="">Selecciona un ancho</option>{widths.map((width) => <option key={width} value={width}>{width} m</option>)}
            </select> : <input required type="number" step={step} min={key === 'margin' ? 0 : step === '1' ? 1 : 0.001} max={key === 'margin' ? 99.99 : undefined}
              value={inputs[key]} onChange={(e) => setInputs({ ...inputs, [key]: e.target.value })} />}</label>)}</div>
          <fieldset><legend>Componentes incluidos</legend><div className="components">{componentNames.map((name, i) => <label key={name}>
            <input type="checkbox" checked={components[i]} onChange={(e) => setComponents((current) => current.map((value, j) => i === j ? e.target.checked : value))} /> {name}
          </label>)}</div></fieldset>
          <button disabled={busy || loadingVersions}>{busy ? 'Calculando…' : 'Calcular y guardar versión'}</button>
        </form><h3>Versiones guardadas</h3>
        {loadingVersions ? <p>Cargando versiones…</p> : versions.length === 0 ? <p>Aún no hay versiones.</p> : versions.map((v) => <article key={v.id}>
          <strong>Versión {v.version}</strong> · {new Date(v.createdAt).toLocaleString('es-ES')}
          {v.summary ? <><p><strong>Total presupuesto: {currency(v.summary.total)}</strong> · Superficie cubierta: {v.summary.area.toLocaleString('es-ES')} m²</p>
            <div className="downloads">
              <a href={`/api/projects/${selected.id}/versions/${v.id}/workbook`}>Descargar Excel</a>
              <a href={`/api/projects/${selected.id}/versions/${v.id}/proposal`}>Descargar propuesta Word (borrador)</a>
            </div>
            <p>La propuesta requiere revisión técnica y comercial antes de enviarla.</p>
            <details><summary>Desglose por componentes</summary><dl>{componentNames.map((name, i) => <React.Fragment key={name}><dt>{name}</dt><dd>{currency(v.summary.components[i])}</dd></React.Fragment>)}</dl></details>
          </> : <p>Versión anterior sin cálculo ni Excel.</p>}
          <details><summary>Datos introducidos</summary><dl>{fields.map(([key, label]) => <React.Fragment key={key}><dt>{label}</dt><dd>{v.inputs[key] == null ? 'No registrado' : key === 'margin' ? `${v.inputs[key] * 100}%` : v.inputs[key]}</dd></React.Fragment>)}</dl></details>
        </article>)}</> : <p>Selecciona o crea un proyecto para añadir versiones.</p>}
      </section>
    </div>
  </main>;
}

createRoot(document.getElementById('root')).render(<App />);
