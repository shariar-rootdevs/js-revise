// Basic Promise level example
const promise = new Promise((resolve, reject) => {
  const success = false

  if (success) {
    resolve('This promise is successful')
  } else {
    reject('This is rejected promise')
  }
})

promise.then((res) => console.log(res)).catch((err) => console.log(err))

const promise2 = new Promise((resolve, reject) => {
  const flag = false

  if (flag) {
    resolve('I got it successful')
  } else {
    reject("I haven't got any result")
  }
})

promise2.then((res) => console.log(res)).catch((err) => console.log(err))

// More Promise concept

function fetchData() {
  return new Promise((resolve) => {
    setTimeout(() => resolve('Data fetched'), 1000)
  })
}

function processData(data) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`${data} has been processed`), 1000)
  })
}

function displayData(data) {
  console.log(data)
}

fetchData()
  .then((data) => processData(data))
  .then((processData) => displayData(processData))
  .catch((err) => console.log(`Error`, err))
  .finally(() => console.log('The end of programing'))

// ekhne jeta hlo seta holo prmoise chaining mane jeta holo seta holo fetchData ekta promsie return kore amra sei value ta nia amra procesData er modhe dise
// an then processData ekta prmoise return kore ba ekta data sei data nia amra displayData er modhe dia dise .

// Promise er kisu advanced useages

// 1️⃣ Promise.all()

// 👉 Purpose: একাধিক promise একসাথে execute করে, এবং সবগুলো সফল (resolved) হলে result দেয়।
// যদি একটা promise fail (reject) করে, তাহলে পুরো Promise.all() fail করে।

const p1 = Promise.resolve('🍎 Apple')
const p2 = Promise.resolve('🍌 Banana')
const p3 = Promise.resolve('🍇 Grapes')

Promise.all([p1, p2, p3])
  .then((results) => console.log('All resolved', results))
  .catch((err) => console.log(`One failed`, err))

//   2️⃣ Promise.race()

// 👉 Purpose: একাধিক promise একসাথে execute করে,
// যেটা আগে settle (resolve/reject) হয়, সেইটার result রিটার্ন করে।

const fast = new Promise((res) => setTimeout(() => res('Fast One'), 1000))
const slow = new Promise((res) => setTimeout(() => res('Slow One'), 3000))

Promise.race([fast, slow])
  .then((result) => console.log('🏁 Winner:', result))
  .catch((err) => console.log('❌', err))

//   3️⃣ Promise.allSettled()

// 👉 Purpose: সব promise complete হওয়া পর্যন্ত wait করে (resolve বা reject — doesn’t matter)।
// তারপর প্রত্যেকটার status ও value / reason দেয়।

const p4 = Promise.resolve('✅ Apple')
const p5 = Promise.reject('❌ Banana failed')
const p6 = Promise.resolve('✅ Grapes')

Promise.allSettled([p4, p5, p6]).then((results) => console.log(results))

// [
//   { status: 'fulfilled', value: '✅ Apple' },
//   { status: 'rejected', reason: '❌ Banana failed' },
//   { status: 'fulfilled', value: '✅ Grapes' }
// ]

// Exercise Part :

// 1. Create Your First Promise

// Create a Promise that resolves with the string "Hello, Promises!" after 1 second.
// Log the result using .then()

const helloPromise = new Promise((resolve) => {
  setTimeout(() => {
    resolve('Hello Promise')
  }, 1000)
})

helloPromise.then((res) => console.log(res))

// 2. Reject a Promise
// Create a Promise that immediately rejects with the message "Something went wrong!".
// Handle the error using .catch().

const rejectPromise = new Promise((resolve, reject) => {
  reject('Your Prmise has been rejected')
})

rejectPromise.catch((res) => console.log(res))

// 3. Simulate Coin Toss
// Return a Promise that randomly resolves to "Heads" or "Tails" after 1 second.

function tossCoin() {
  const coinOptions = ['Head', 'Tails']

  return new Promise((resolve) => {
    const random = Math.floor(Math.random() * 2)
    console.log(random)

    resolve(coinOptions[random])
  })
}

tossCoin().then((res) => console.log(`Toss result is ${res}`))

// 4. Promise with Condition
// Create a function checkAge(age) that returns a Promise.
// Resolve if age >= 18, reject otherwise.

function checkAge(age) {
  return new Promise((resolve, reject) => {
    if (age >= 18) {
      resolve('Adult age')
    } else {
      reject('Not an adult')
    }
  })
}

checkAge(20)
  .then((res) => console.log(res))
  .catch((err) => console.log(err))

// 5. Chain Promises Sequentially
// Create three Promises that log:
// "Step 1 done"
// "Step 2 done"
// "Step 3 done"
// Chain them using .then().

const firstPromise = new Promise((resolve) => resolve('Step 1 done'))
const secondPromise = new Promise((resolve) => resolve('Step 2 done'))
const thirdPromise = new Promise((resolve) => resolve('Step 3 done'))

firstPromise
  .then((res) => {
    console.log(res)
    return secondPromise
  })
  .then((res) => {
    console.log(res)
    return thirdPromise
  })
  .then((res) => {
    console.log(res)
  })
  .catch((err) => console.log(err))

//   6. Value Transformation in Chain
// Create a Promise that resolves with 5.
// Chain .then() handlers to double it, then square it.
// Final output should be 100.

function getNumber() {
  return new Promise((resolve) => {
    resolve(5)
  })
}

function getDouble(num) {
  return new Promise((resolve) => {
    resolve(2 * num)
  })
}

function getSquare(num) {
  return new Promise((resolve) => {
    resolve(num * num)
  })
}

getNumber()
  .then((res) => {
    console.log('First the number was', res)
    return getDouble(res)
  })
  .then((res) => {
    console.log('After doubling the number', res)
    return getSquare(res)
  })
  .then((res) => {
    console.log('The final result is', res)
  })
  .catch((err) => console.log(err))

//  7. Chain with Random Rejection
// First .then() resolves to "Start".
// Second .then() randomly throws an error or returns "Continue".
// Handle rejection gracefully.

const randomStep = () => {
  return new Promise((resolve, reject) => {
    const random = Math.floor(Math.random() * 10)
    if (random > 5) {
      resolve('Continue')
    } else {
      reject('Step failed')
    }
  })
}

Promise.resolve('Start')
  .then((res) => {
    console.log(res) // prints "Start"
    return randomStep() // return the random promise
  })
  .then((res) => console.log(res)) // prints "Continue" if resolved
  .catch((err) => console.log('Error:', err)) // catches rejection

//   . Multiple then() calls on same Promise
// Create a single resolved Promise.
// Attach two different .then() handlers to it.
// Explain that both run independently.

function multipleThen() {
  return new Promise((resolve, reject) => {
    resolve('This is Resolved')
  })
}

// First then handler
multipleThen().then((res) => console.log(res))

// Second then handler
multipleThen().then((res) => console.log(res))

// Handler 1: This is Resolved
// Handler 2: This is Resolved

// Key points:

// একই Promise এ multiple .then() independent কাজ করে।

// প্রতিটা .then() receive করে same resolved value।

// .then() chain না হলে ও সব .then() run হবে।

// 10. Implement fakeDBQuery()
// Create a function that simulates a DB query with a random delay and returns data (like a user object).
// Chain multiple fake queries.

function fakeDBQuery(userId) {
  return new Promise((resolve, reject) => {
    // random delay between 0.5s to 2s
    const delay = Math.floor(Math.random() * 1500) + 500

    setTimeout(() => {
      // simulate some fake data
      const users = {
        1: { name: 'Alice', age: 25 },
        2: { name: 'Bob', age: 30 },
        3: { name: 'Charlie', age: 28 },
      }

      const user = users[userId]
      if (user) {
        resolve(user)
      } else {
        reject('User not found')
      }
    }, delay)
  })
}

fakeDBQuery(1)
  .then((user) => {
    console.log('First query result:', user)
    return fakeDBQuery(2) // return next fake query
  })
  .then((user) => {
    console.log('Second query result:', user)
    return fakeDBQuery(3)
  })
  .then((user) => {
    console.log('Third query result:', user)
  })
  .catch((err) => console.log('Error:', err))
