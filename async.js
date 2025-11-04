import { readFile } from 'fs/promises'
const promise = new Promise((resolve, reject) => {
  setTimeout(() => resolve('Your resutl has come'), 2000)
})

async function myFunction() {
  try {
    const res = await promise
    console.log(res)
  } catch (err) {
    console.log(err)
  }
}

myFunction()

// Async Js Exercise :

// 1. Create a function wait(ms) that returns a promise which resolves after ms milliseconds. Use async/await to log messages before and after the delay

async function wait(ms) {
  try {
    const result = await new Promise((resolve) => {
      setTimeout(() => {
        resolve({ name: 'Shariar', age: 30 })
      }, ms)
    })

    return result
  } catch (error) {
    console.log(error.message)
  }
}

async function main() {
  const result = await wait(2000)
  console.log(result.name)
}

main()

// undefined
// Your resutl has come

// 2. Using async/await, log "One", then after 1 second log "Two", then "Three" after another 2 seconds. No setTimeout outside of promises

async function printNumber() {
  try {
    const first = await new Promise((resolve) => {
      setTimeout(() => {
        resolve('One')
      }, 1000)
    })

    console.log(first)

    const second = await new Promise((resolve) => {
      setTimeout(() => {
        resolve('Two')
      }, 2000)
    })
    console.log(second)
    const third = await new Promise((resolve) => {
      setTimeout(() => {
        resolve('Three')
      }, 3000)
    })

    console.log(third)
  } catch (err) {
    console.log(err)
  }
}

printNumber()

// Use fetch() with async/await to load a local JSON file (data.json) and display its contents in the console

async function fetchData() {
  try {
    const data = await readFile('./demo.json', 'utf-8')
    const obj = JSON.parse(data)
    // console.log(obj)
  } catch (err) {
    console.error('Error fetching JSON:', err)
  }
}

fetchData()

// 4. Use the public API https://jsonplaceholder.typicode.com/users/1 to fetch and display the user’s name, email, and address on the page

async function fetchApiData() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users/1')
    const data = await res.json()
    console.log(data)
  } catch (err) {}
}

fetchApiData()

// Notice : 5 , 6 baki thakko pore korba
