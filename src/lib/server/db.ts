import { MongoClient } from 'mongodb';
import * as env from '$app/env/private';
export const client = new MongoClient(env.MONGODB_URI);
export const db = client.db(env.MONGODB_DB);
