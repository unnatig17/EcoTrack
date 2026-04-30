// In-memory data store for the sandbox environment
export const users = [];
export const reports = [];
export const analytics = [];
export const eco_points_log = [];

export const initDB = async () => {
  console.log('Using in-memory data store for maximum stability.');
  return true;
};

// Simulation of a query pool for any remaining legacy calls
const dbWrapper = {
  query: async (text, params) => {
    console.log('In-memory shim: Ignoring SQL query:', text);
    // Minimal implementation to prevent crashes if something still calls pool.query
    return { rows: [] };
  }
};

export default dbWrapper;
