export function memoryDb() {
  const items = [];
  return {
    async list() { return items; },
    async create(item) { items.push(item); return item; }
  };
}