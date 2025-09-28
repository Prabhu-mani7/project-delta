export async function getDb() {
  if (process.env.USE_DYNAMO === 'true') {
    const { dynamoDb } = await import('./dynamo.js');
    return dynamoDb({
      tableName: process.env.DDB_TABLE,
      region: process.env.AWS_REGION || 'us-east-1'
    });
  } else {
    const { memoryDb } = await import('./memory.js');
    return memoryDb();
  }
}