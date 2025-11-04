const { ar } = require('zod/v4/locales')

function fetchData(callback) {
  console.log('Data fetched')
  callback()
}

function processData(callback) {
  console.log('Data processed')
  callback()
}

function displayData() {
  console.log('Data displayed')
}

fetchData(function () {
  processData(function () {
    displayData()
  })
})

// 1. Pass a function to greet a user and then thank them

function executeTask(task) {
  task() // callback execution
  console.log('Thank you everyone for your time!')
}

function sayHello() {
  console.log('Hello Everyone!')
}

// Execute
executeTask(sayHello)

// 2. Implement a calculator function that accepts two numbers and a callback to perform operations like add, subtract

function calculator(a, b, operationCallBack) {
  operationCallBack(a, b)
}

function addition(a, b) {
  console.log('The addition is', a + b)
}

function substraction(a, b) {
  console.log('The substraction is', a - b)
}

calculator(4, 5, addition)
calculator(6, 5, substraction)

// 3. Create a delayedMessage function that prints a message after a delay using setTimeout

function delayMessage(message, delay, callback) {
  setTimeout(() => {
    console.log(message)
    callback()
  }, delay)
}

function reply() {
  console.log('What do you want to learn from us')
}

delayMessage('Sorry for the delay', 2000, reply)

// 4. Implement a function that filters numbers in an array based on a condition provided via callback

function filterNumbers(arr, conditionCallback) {
  let newArr = arr.filter(conditionCallback)
  console.log(newArr)
}

filterNumbers([1, 2, 3, 4], (n) => n > 2)

// 5. Execute a sequence of tasks one after another using callbacks

function task1(callback) {
  console.log('Task 1 done')
  callback()
}

function task2(callback) {
  console.log('Task 2 done')
  callback()
}

function task3() {
  console.log('Task 3 done')
}

// Call them in sequence using nested callbacks

task1(() => {
  task2(() => {
    task3()
  })
})
