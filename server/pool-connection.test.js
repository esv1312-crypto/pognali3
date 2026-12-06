const test = require('node:test');
const assert = require('node:assert/strict');
const { acquirePoolClient } = require('./pool-connection');

test('returns a client when the pool connection succeeds', async () => {
  const client = { release() {} };
  const result = await acquirePoolClient({ connect: async () => client }, () => {});
  assert.equal(result, client);
});

test('contains pool connection timeouts and reports them instead of rejecting', async () => {
  const error = new Error('Connection terminated due to connection timeout');
  const reported = [];
  const result = await acquirePoolClient(
    { connect: async () => { throw error; } },
    caught => reported.push(caught)
  );

  assert.equal(result, null);
  assert.deepEqual(reported, [error]);
});
