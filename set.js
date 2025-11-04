console.log('Learning set')
// Set is a  collection of unique element . And the element can be any type . mane amra js er array er moto sob

const set = new Set() // Set(0) {}

console.log(set)

// declaring with values
const fruitSet = new Set(['mango', 'banana', 'orange', 'licci'])

console.log(fruitSet) //  Set(4) { 'mango', 'banana', 'orange', 'licci' }

// set asole dkehte amader oi math er set er moto second bracket dia suru hoy

// kivbe seta a new value add korbo

fruitSet.add('Tomatto')
fruitSet.add('New')

console.log('Now fruitSet is', fruitSet)

// kintu duplicate dawa cholbe na

fruitSet.add('Tomatto') // eta r dhukbe na ager tai thakbe ba replace hbe eki jinis dui bar hbe na

// check availabity ekta element set a ase naki seta amra check korbo kivbe :

console.log('Does the mango is there in the set', fruitSet.has('mango')) // true

// delete

fruitSet.delete('Tomatto')

console.log('After deletion', fruitSet)

// jode clear kore dite chai pura set :

// fruitSet.clear()

// eta korle ekdom pura set clear hoye jabe r kno jamela thakbe na ekhne

// ekhn ekta set k kivbe iterate korbo seta amra dekhbo

const houseNo = new Set([360, 357, 101])

console.log(houseNo.values()) //  { 360, 357, 101 }

// iterate over the set

for (const number of houseNo) {
  console.log('house number is', number)
}

// How to convert set into array

const houseNumberArr = [...houseNo]

console.log('House Number Array is', houseNumberArr) // [ 360, 357, 101 ]

// How to covert Array to set

const numbers = [1, 2, 3, 2, 4, 1, 5, 5, 5]

const uniqueNumbers = new Set(numbers)

console.log('Unique number set is', uniqueNumbers) // eta te kno duplicate thakbe na ekdom ekta element ekbarei thakbe

// object and set nia discussion

let person = {
  name: 'Alex',
  age: 32,
}

const pSet = new Set()
pSet.add(person)

console.log(pSet) //  { { name: 'Alex', age: 32 } }

person = {}

console.log(person)

pSet.add(person)

console.log(person)

// ekhne person dui bar add kora jasche . karon object to pass by reference mane ager perosn memory te ek jaygay cilo r ekhkaar empty objet alad value nai thakbe tai
// tara alada tai set a add htoe prblem nai

// amra ekta empty set create kore tar modhe arma ekta objct dhukay dilam

// Union , Intersection and Difference er new

const A = new Set([1, 2, 3])
const B = new Set([3, 4, 5])

const union = new Set([...A, ...B])
console.log('Union:', union)

// --------------------
// 2️⃣ Intersection
const intersection = new Set([...A].filter((x) => B.has(x)))
console.log('Intersection:', intersection)
// Output: Set { 3 }

// 3️⃣ Difference (A - B)
const difference = new Set([...A].filter((x) => !B.has(x)))
console.log('Difference (A - B):', difference)
// Output: Set { 1, 2 }

// Ekhne amra union , inersection , egula khub manually method dia korse but egular pichone built in kno method ase naki seta amader khuje dekthe hbe

// union , intersection and difference egular suppor sudhu modern browser a ase etar suppor amra node environment a pabo na

// super set and subset

const C = new Set([1, 2])
const D = new Set([1, 2, 3, 4])

// Check if A is subset of B
const isSubset = [...C].every((element) => D.has(element))

console.log('A is subset of B:', isSubset)
