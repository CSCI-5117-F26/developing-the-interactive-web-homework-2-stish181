import { MongoClient } from 'mongodb';
import { attachDatabasePool } from '@vercel/functions';
import * as env from '$app/env/private';
export const client = new MongoClient(env.MONGODB_URI);
attachDatabasePool(client);
export const db = client.db(env.MONGODB_DB);
