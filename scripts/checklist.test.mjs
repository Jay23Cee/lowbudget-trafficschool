import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import ts from 'typescript'

const source = await readFile(new URL('../src/data/california-funnel.ts', import.meta.url), 'utf8')
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
})
const { getHelperResult } = await import(
  'data:text/javascript;base64,' + Buffer.from(outputText).toString('base64')
)

const clear = {
  courtAllowed: 'yes',
  deadlineKnown: 'yes',
  commercialConcern: 'no',
  priorTrafficSchool: 'no',
  providerVerification: 'yes',
}

test('provider review requires five completed checks with no unresolved questions', () => {
  assert.equal(getHelperResult({}), 'incomplete')
  assert.equal(getHelperResult(clear), 'review')
  for (const [key, answer] of Object.entries(clear)) {
    const partial = { ...clear }
    delete partial[key]
    assert.equal(getHelperResult(partial), 'incomplete')
    for (const uncertain of [answer === 'yes' ? 'no' : 'yes', 'not-sure']) {
      assert.equal(getHelperResult({ ...clear, [key]: uncertain }),
        key === 'providerVerification' ? 'school' : 'court')
    }
  }
  assert.equal(getHelperResult({ priorTrafficSchool: 'yes', providerVerification: 'no' }), 'court')
})
