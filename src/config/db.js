const collections = new Map();

function createCollection(name) {
  if (!collections.has(name)) collections.set(name, []);
  const rows = collections.get(name);
  return {
    async insertOne(document) {
      const inserted = { _id: `${name}_${rows.length + 1}`, ...document };
      rows.push(inserted);
      return { insertedId: inserted._id, acknowledged: true };
    },
    find() {
      return {
        async toArray() {
          return [...rows];
        }
      };
    }
  };
}

function getDB() {
  return {
    collection: createCollection
  };
}

module.exports = { getDB };
