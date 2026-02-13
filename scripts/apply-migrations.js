/* eslint-disable no-console */
const fs = require('fs');
const path = require('path');
const { Client } = require('pg');

async function run() {
  const connectionString = process.env.SUPABASE_DB_URL;
  if (!connectionString) {
    throw new Error('Missing SUPABASE_DB_URL');
  }

  const client = new Client({ connectionString, ssl: { rejectUnauthorized: false } });
  await client.connect();

  await client.query('create table if not exists public.migration_logs (id bigserial primary key, name text unique not null, executed_at timestamptz default now())');

  const migrationsDir = path.join(process.cwd(), 'supabase/migrations');
  const files = fs.readdirSync(migrationsDir).filter((f) => f.endsWith('.sql')).sort();

  for (const file of files) {
    const exists = await client.query('select 1 from public.migration_logs where name = $1', [file]);
    if (exists.rowCount > 0) {
      console.log(`Skipping ${file}`);
      continue;
    }

    const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
    await client.query('begin');
    try {
      await client.query(sql);
      await client.query('insert into public.migration_logs(name) values($1)', [file]);
      await client.query('commit');
      console.log(`Applied ${file}`);
    } catch (error) {
      await client.query('rollback');
      throw error;
    }
  }

  await client.end();
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
