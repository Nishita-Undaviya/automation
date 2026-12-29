# Playwright + TypeScript Practice

Playwright test automation practice using TypeScript.

## Setup
npm install
npx playwright install

## Run tests
npx playwright test
npx playwright show-report

## open playwright inspector window
npx playwright codegen
npx playwright codegen -o tests/codegentest.spec.ts // npx playwright codegen --output tests/codegentest.spec.ts
npx playwright codegen -o test/session11/dviceexamplecodegen.spec.ts --device 'iPhone 14'
npx playwright codegen -o tests/session11/viewportcodegen.spec.ts --viewport-size '1280,720'

## debug test 
npx playwright test browserexamplecodegen.spec.ts --debug

## Trace with command 
npx playwright test tracing.spec.ts --trace on

## Run Specific Group Tests 
npx playwright test groupingtest.spec.ts --grep Group 1

## To Run Tagged Tests 
npx playwright test tagging.spec.ts --grep '@sanity'