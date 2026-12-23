const TS = window.TS || {}; TS.modules = TS.modules || {};
TS.modules.settings = {
  render(c) {
    const s = TS.storage.getSettings();
    c.innerHTML = `
      <div class="page-header"><h1>Settings</h1></div>
      <div class="settings-grid">
        <section class="panel"><div class="panel-header"><h2>Theme</h2></div><div class="panel-body">
          <select class="input" id="theme"><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select>
        </div></section>
        <section class="panel"><div class="panel-header"><h2>Sample Data</h2></div><div class="panel-body">
          <button class="btn btn-primary" id="sample">Load Sample</button>
        </div></section>
        <section class="panel"><div class="panel-header"><h2>Backup</h2></div><div class="panel-body">
          <div class="btn-row"><button class="btn btn-primary" id="export">Export JSON</button>
            <label class="btn btn-ghost">Import<input type="file" id="import" accept=".json" hidden></label></div>
        </div></section>
        <section class="panel"><div class="panel-header"><h2>Reset</h2></div><div class="panel-body">
          <button class="btn btn-danger" id="clear">Clear All Data</button>
        </div></section>
      </div>`;
    c.querySelector('#theme').value = s.theme || 'system';
    c.querySelector('#theme').onchange = e => { TS.app.setTheme(e.target.value); TS.utils.toast('Theme updated', 'success'); };
    c.querySelector('#sample').onclick = () => TS.app.loadSample();
    c.querySelector('#export').onclick = () => { TS.utils.downloadJSON(TS.storage.exportAll(), 'journalink-backup.json'); TS.utils.toast('Exported', 'success'); };
    c.querySelector('#import').onchange = async e => {
      try { const d = JSON.parse(await e.target.files[0].text()); if (confirm('Overwrite?')) { TS.storage.importAll(d); TS.utils.toast('Imported', 'success'); TS.router.navigate('dashboard'); } } catch { TS.utils.toast('Invalid file', 'error'); }
      e.target.value = '';
    };
    c.querySelector('#clear').onclick = () => { if (confirm('Delete all data?')) { TS.storage.clearAll(); TS.utils.toast('Cleared', 'info'); this.render(c); } };
  }
};
window.TS = TS;
