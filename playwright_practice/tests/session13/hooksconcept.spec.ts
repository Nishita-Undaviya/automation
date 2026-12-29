import { test, expect } from '@playwright/test'

test.beforeAll('Before All Test', async () => {
    console.log('Before Starting All Tests')
})

test.afterAll('After All Test', async () => {
    console.log('After Completing All Tests')
})

test.beforeEach('Before Each Tests', async () => {
    console.log('before each tests')
})

test.afterEach('After Each Tests', async () => {
    console.log('After Each tests')
})

test('Test 1', async () => {
    console.log('Test 1')
})

test('Test 2', async () => {
    console.log('Test 2')
})
test('Test 3', async () => {
    console.log('Test 3')
})
test('Test 4', async () => {
    console.log('Test 4')
})