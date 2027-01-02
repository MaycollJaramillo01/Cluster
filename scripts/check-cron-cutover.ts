import assert from 'node:assert/strict';

async function main() {
  const calls: string[] = [];
  function mock(moduleName: string, handlers: Record<string, () => unknown>) {
    const id = require.resolve(moduleName);
    const stub = Object.fromEntries(Object.entries(handlers).map(([name, handler]) => [name, async () => {
      calls.push(name);
      return handler();
    }]));
    require.cache[id] = { id, filename: id, loaded: true, exports: stub } as NodeModule;
  }
  mock('@/lib/crm/ingest-relay', { retryLeadRelay: () => 0 });
  mock('@/lib/crm/automations', { processDue: () => 0 });
  mock('@/lib/crm/campaigns', { processCampaignSends: () => ({ sent: 0, failed: 0 }) });
  mock('@/lib/valux/transfers', { expireTransfers: () => 0 });
  mock('@/lib/valux/reconcile', { nightlyReconcile: () => null, retryPendingStripePayments: () => 0 });
  mock('@/lib/valux/mail-queue', { retryAcademiaMail: () => 0 });
  mock('@/lib/valux/followups', { runFollowups: () => 0 });
  mock('@/lib/valux/transfer-fulfillment', { retryApprovedTransfers: () => 0 });
  mock('@/lib/valux/alerts', { alertTeam: () => { throw new Error('Alerta inesperada'); } });
  process.env.CRON_SECRET = 'clave-local-de-prueba';
  const { GET } = await import('@/app/api/cron/crm/route');
  for (const mode of ['false', 'lms-only', 'true']) {
    calls.length = 0;
    process.env.CRM_OPERATIONS_ENABLED = mode;
    const request: Request = new Request('https://example.test/api/cron/crm', { headers: { authorization: 'Bearer '+process.env.CRON_SECRET } });
    assert.equal((await GET(request)).status, 200);
    assert(calls.includes('retryLeadRelay'));
    for (const name of ['retryAcademiaMail','retryPendingStripePayments','nightlyReconcile','runFollowups','expireTransfers','retryApprovedTransfers'])
      assert.equal(calls.includes(name), mode !== 'false', name);
    for (const name of ['processDue','processCampaignSends']) assert.equal(calls.includes(name), mode === 'true', name);
  }
  console.log('OK reenvío, tareas académicas y campañas en los tres modos');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
