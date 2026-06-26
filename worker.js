'use strict';

// JavaScript is single-threaded by default, but Node.js can use real threads
// via the worker_threads module. This file shows a practical example.

const os = require('node:os');
const { Worker, isMainThread, parentPort, workerData } = require('node:worker_threads');

function isPrime(n) {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;

  const limit = Math.floor(Math.sqrt(n));
  for (let i = 3; i <= limit; i += 2) {
    if (n % i === 0) return false;
  }

  return true;
}

function countPrimesInRange(start, end) {
  let count = 0;
  for (let n = Math.max(2, start); n <= end; n += 1) {
    if (isPrime(n)) count += 1;
  }
  return count;
}

if (!isMainThread) {
  const { start, end } = workerData;
  const startedAt = Date.now();
  const count = countPrimesInRange(start, end);

  parentPort.postMessage({
    start,
    end,
    count,
    ms: Date.now() - startedAt,
  });
}

async function runSingleThread(maxNumber) {
  const startedAt = Date.now();
  const count = countPrimesInRange(2, maxNumber);

  return {
    count,
    ms: Date.now() - startedAt,
  };
}

function runWorker(start, end) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(__filename, {
      workerData: { start, end },
    });

    worker.once('message', resolve);
    worker.once('error', reject);

    worker.once('exit', (code) => {
      if (code !== 0) {
        reject(new Error(`Worker stopped with exit code ${code}`));
      }
    });
  });
}

async function runMultiThread(maxNumber, workerCount) {
  const startedAt = Date.now();
  const chunkSize = Math.ceil((maxNumber - 1) / workerCount);
  const tasks = [];

  for (let i = 0; i < workerCount; i += 1) {
    const start = 2 + i * chunkSize;
    const end = Math.min(maxNumber, start + chunkSize - 1);

    if (start <= end) {
      tasks.push(runWorker(start, end));
    }
  }

  const parts = await Promise.all(tasks);
  const count = parts.reduce((sum, part) => sum + part.count, 0);

  return {
    count,
    ms: Date.now() - startedAt,
    parts,
  };
}

async function main() {
  const maxNumber = Number(process.argv[2]) || 750000;
  const cpuCount = os.cpus().length;
  const workerCount = Number(process.argv[3]) || Math.max(2, Math.min(cpuCount, 8));

  console.log('--- Worker Threads Demo (Node.js) ---');
  console.log(`Count primes from 2 to ${maxNumber}`);
  console.log(`CPU cores: ${cpuCount}`);
  console.log(`Workers: ${workerCount}`);
  console.log('');

  const single = await runSingleThread(maxNumber);
  console.log(`[Single thread] primes=${single.count}, time=${single.ms}ms`);

  const multi = await runMultiThread(maxNumber, workerCount);
  console.log(`[Multi thread ] primes=${multi.count}, time=${multi.ms}ms`);

  const speedup = (single.ms / multi.ms).toFixed(2);
  console.log(`Speedup: x${speedup}`);
  console.log('');

  console.log('Worker details:');
  for (const part of multi.parts) {
    console.log(`- [${part.start}..${part.end}] => ${part.count} primes in ${part.ms}ms`);
  }
}

if (isMainThread) {
  main().catch((error) => {
    console.error('Error:', error);
    process.exitCode = 1;
  });
}
