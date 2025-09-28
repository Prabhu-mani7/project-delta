import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand, ScanCommand } from '@aws-sdk/lib-dynamodb';

export function dynamoDb({ tableName, region }) {
  if (!tableName) throw new Error('DDB_TABLE is required when USE_DYNAMO=true');
  const client = DynamoDBDocumentClient.from(new DynamoDBClient({ region }));
  return {
    async list() {
      const out = await client.send(new ScanCommand({ TableName: tableName }));
      return out.Items || [];
    },
    async create(item) {
      await client.send(new PutCommand({ TableName: tableName, Item: item, ConditionExpression: 'attribute_not_exists(id)' }));
      return item;
    }
  };
}