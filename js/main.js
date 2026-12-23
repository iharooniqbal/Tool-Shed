document.addEventListener('DOMContentLoaded', () => {
  TS.router.register('dashboard', el => TS.modules.dashboard.render(el));
  TS.router.register('items', el => TS.modules.items.render(el));
  TS.router.register('logs', el => TS.modules.logs.render(el));
  TS.router.register('settings', el => TS.modules.settings.render(el));
  TS.app.init();
});
