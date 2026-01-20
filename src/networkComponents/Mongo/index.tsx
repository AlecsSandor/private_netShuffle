import { FeedItem } from "../../types";
import { MongoClient } from "mongodb";

const MONGO_URI = ""; // or your online URI
const DB_NAME = "netshuffle";
const COLLECTION_NAME = "posts";

export async function fetchFeedItems(): Promise<FeedItem[]> {
  const client = new MongoClient(MONGO_URI);
  try {
    await client.connect();
    const db = client.db(DB_NAME);
    const collection = db.collection(COLLECTION_NAME);

    const documents = await collection.find({}).toArray(); // fetch all posts

    // Map Mongo documents to FeedItem type
    const feedItems: FeedItem[] = documents.map((doc) => ({
      id: doc._id.toString(),
      username: doc.username || "curated",
      avatar: doc.avatar || `https://i.pravatar.cc/150?img=1`,
      content: doc.content || [],
    }));

    return feedItems;
  } catch (err) {
    console.error("Error fetching posts from MongoDB:", err);
    return [];
  } finally {
    await client.close();
  }
}