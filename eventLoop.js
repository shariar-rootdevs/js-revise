console.log('Learn async code') // syncronous

let a = 5
console.log(5) // syncronous

let b = 5
console.log(a + b) // syncronous

setTimeout(() => {
  console.log('Print after some delay')
}, 2000)

async function fetchData() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos/1')
    const data = await res.json()
    console.log(data)
  } catch (error) {
    console.log(error)
  }
}

let c = 7

// syncronous

const promise = new Promise((resolve, reject) => {
  resolve(a + b + c)
})

console.log(c)

promise.then((res) => console.log('The result is', res))

fetchData()
