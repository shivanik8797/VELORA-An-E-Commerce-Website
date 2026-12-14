import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const backend = fileURLToPath(new URL('../backend/', import.meta.url));
const tasks = {validate:['validate'],status:['migrate','status'],migrate:['migrate','deploy'],generate:['generate']};
const task = process.argv[2];
if (!Object.hasOwn(tasks,task)) { console.error('Usage: node database/manage.mjs validate|status|migrate|generate'); process.exit(2); }
const prisma = fileURLToPath(new URL('../backend/node_modules/prisma/build/index.js',import.meta.url));
if (!existsSync(prisma)) {console.error('Install backend dependencies first: cd backend; npm install');process.exit(1);}
const result = spawnSync(process.execPath,[prisma,...tasks[task]],{cwd:backend,stdio:'inherit'});
if(result.error) console.error(result.error.message);
process.exitCode=result.status??1;
