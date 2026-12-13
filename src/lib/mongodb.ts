import { MongoClient } from "mongodb";

const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

/**
 * MONGODB_URI 가 실제 값으로 설정되어 있는지 확인한다.
 * 비어 있거나 .env.example 의 자리표시자(<user> 등)가 남아 있으면 미설정으로 본다.
 */
export function isDbConfigured(): boolean {
  const uri = process.env.MONGODB_URI?.trim();
  return !!uri && !/[<>]/.test(uri);
}

/** DB 미설정이면 null (클릭 저장만 비활성화되고 나머지 기능은 정상 동작) */
export function getClient(): Promise<MongoClient> | null {
  if (!isDbConfigured()) return null;
  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(
      process.env.MONGODB_URI as string,
      { serverSelectionTimeoutMS: 5000 },
    ).connect();
  }
  return globalForMongo._mongoClientPromise;
}
