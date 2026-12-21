import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { readdir } from 'node:fs/promises'
import { createServer } from 'node:http'

async function runTests() {
  // Expand paths here so Windows and Node 20 need no shell glob support.
  const tests = (await readdir('scripts'))
    .filter(name => name.endsWith('.test.mjs'))
    .map(name => 'scripts/' + name)
  if (!tests.length) throw new Error('No test files found')
  const runner = spawn(process.execPath, ['--test', ...tests], { stdio: 'inherit' })
  const [exitCode] = await once(runner, 'exit')
  process.exitCode = exitCode ?? 1
}

if (process.argv.includes('--unit')) {
  await runTests()
} else {
  process.env.NODE_ENV = 'production'
  const { default: next } = await import('next')
  const hostname = '127.0.0.1'
  const server = createServer()
  await once(server.listen(0, hostname), 'listening')
  const { port } = server.address()
  const app = next({ dev: false, hostname, port })
  try {
    await app.prepare()
    server.on('request', app.getRequestHandler())
    process.env.TEST_ORIGIN = 'http://' + hostname + ':' + port
    await runTests()
  } finally {
    server.close()
    server.closeAllConnections()
    await app.close()
  }
}
