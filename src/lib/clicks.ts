import { getClient } from "./mongodb";

type ClickDoc = { _id: string; count: number };

async function collection() {
  const client = await getClient();
  return client ? client.db("linknamu").collection<ClickDoc>("clicks") : null;
}

export async function incrementClick(linkId: string): Promise<boolean> {
  const col = await collection();
  if (!col) return false;
  await col.updateOne({ _id: linkId }, { $inc: { count: 1 } }, { upsert: true });
  return true;
}

export async function getClickCounts(): Promise<Record<string, number>> {
  try {
    const col = await collection();
    if (!col) return {};
    const docs = await col.find().toArray();
    return Object.fromEntries(docs.map((d) => [d._id, d.count]));
  } catch (e) {
    console.error("클릭 수 조회 실패", e);
    return {};
  }
}
