async function acquirePoolClient(pool, onError = () => {}) {
  try {
    return await pool.connect();
  } catch (error) {
    onError(error);
    return null;
  }
}

module.exports = { acquirePoolClient };
