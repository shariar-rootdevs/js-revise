console.log('This is fetch')

// https://jsonplaceholder.typicode.com/users/1

async function fetchData(url) {
  try {
    const response = await fetch(url)
    const data = await response.json()
    // console.log(data)
  } catch (error) {
    console.log(error)
  }
}

fetchData('https://jsonplaceholder.typicode.com/users/1')

// Fetch api with qury peramters
// query peramter kih seta amra jane j page , limit egula j amra dei egula cilo hosche query peramter  . main url er pore jdoe ? ei rokkom ekta question mark er pre hoy

async function fetchDataWthQuery(url) {
  const queryParams = {
    _embed: 'comments',
    views: 100,
  }
  try {
    const queryString = new URLSearchParams(queryParams).toString() // ?_embed=comments&views=100
    const newUrl = `${url}?${queryString}`
    const response = await fetch(newUrl)
    const data = await response.json()
    console.log(data)
  } catch (error) {
    console.log(error)
  }
}

fetchDataWthQuery('https://jsonplaceholder.typicode.com/users/1')

// fetch api structure for POST request :

async function postData(url, data) {
  try {
    const response = await fetch(url, {
      method: 'POST', // HTTP method
      headers: {
        'Content-Type': 'application/json', // sending JSON data
      },
      body: JSON.stringify(data), // convert JS object → JSON string
    })

    // Handle response
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`)
    }

    const result = await response.json() // convert response → JS object
    console.log('Success:', result)
    return result
  } catch (error) {
    console.error('Error:', error)
  }
}

// json r objecat er mdohe difference ase seta kivbe chinbo
const obj = { name: 'Duke' }
const jsonStr = '{"name":"Duke"}'

console.log(typeof obj) // "object"
console.log(typeof jsonStr) // "string"

async function updateUserPut(userId, updatedData) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json', // server knows body is JSON
      },
      body: JSON.stringify(updatedData), // JS object → JSON string
    })

    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`)

    const result = await response.json()
    console.log('PUT Success:', result)
  } catch (error) {
    console.error('PUT Error:', error)
  }
}

// Usage
updateUserPut(1, { name: 'Duke Updated', age: 31, email: 'duke@example.com' })

async function updateUserPatch(userId, partialData) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(partialData),
    })

    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`)

    const result = await response.json()
    console.log('PATCH Success:', result)
  } catch (error) {
    console.error('PATCH Error:', error)
  }
}

// Usage
updateUserPatch(1, { age: 32 }) // Only update age

// PUT mane always: “Ei object ta full replacement korbe, baki missing properties delete hote pare”
// PATCH mane: “Ei object er specified properties update korbe, baki thik thakbe” ✅

// custom req

const request1 = new Request('http://localhost:3000/posts', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    id: crypto.randomUUID(),
    title: 'How to cancel a Request',
    views: 0,
  }),
})

// Ekhane tumi explicitly Request object create korcho

// Request class → browser/Web API er ekta class

// Eta internally ekta object banay jekhane url, method, headers, body etc. thake

// Tumi pore fetch-e pass korte paro:

// ekhne oi requst object take jode kaje lagai evbe

async function post(request1) {
  try {
    const response = await fetch(request1)

    if (!response.ok) {
      throw new Error(`Response status : ${response.status}`)
    }
    const result = await response.json()

    console.log('Sucess', result)
  } catch (error) {
    console.error('Error', error)
  }
}

// ekhn post function take just call kroe dibo request1 object dia ...

// What is remaining here

// canel Request

// Exeercise
