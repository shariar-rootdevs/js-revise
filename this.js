console.log('This is this keywrod')

console.log(global)

console.log(this === global)

// ei rokom global bapar charao amader this k duita contexta chinta korte hbe ekta holo objecat er aspect a and r ekta holo function er aspect a

const employee = {
  id: 'A5778',
  firstName: 'Alex',
  lastName: 'B',

  retrunThis: function () {
    return this
  },
}

console.log('This inside the employye object is', employee.retrunThis())

// ekhne jeta hosche seta holo amra ei pura function tai print kore dilam r kih

// Point:
// 1. Amra jokhn kno object er vitore kno method / function k call diye thake tahle oi function e modhe jode this use hoy ei this mane holo oi full object ta

const Tom = {
  name: 'Tom',
  age: 7,
}

const jerry = {
  name: 'Jerry',
  age: 3,
}

function greetMe(obj) {
  obj.logMessage = function () {
    console.log(`${this.name} is ${this.age} years old`)
  }
}

//  ekhe asole amra ekta common function banay nise amra chaile jeta krote pare ei function ta call kore vitore j logMessage function ta ase oi function ta amra Tom ba
// Jerry j kno ekta object er sathe jure dite pare tar maen eta holo j amra object er mdohe ekta property jure dialm object er mdohe amra ekta method add kroe dise tai to
// And then nicher oi line ta  Tom.logMessage() eta dia amra ja kortese ta holo amra Tom object er oi method ta call korese r kih

greetMe(Tom)

Tom.logMessage()

// Tahle  kno function a amader this ue hoile amder jode bujte hoy j ei this er value kih tahle amader khujte hbe j kon jaygay asole ei function ta kon object dia call kora hoise
// Thale amra bujbo j ei this er value konta

function sayName() {
  console.log('this is insdide a function', this)
}

sayName()

// Exception :

function outer(a) {
  console.log('this inside an otuer function', this) // strict mood a undefiend and normal mood a global object

  return function inner(b) {
    console.log('this is insider inner function', this) // strick mood a undeifed and normal mooda a global object
  }
}

const outerResult = outer(5)
outerResult(3)

// With Arrow Function

console.log(this)

const getFood = () => this

console.log(getFood())

const food = {
  name: 'Mango',
  color: 'Yellow',
  getNormal: function () {
    return `${this.name} is ${this.color}`
  },
  getDesc: () => `${this.name} is ${this.color}`,

  getDesc2: (() => `${this.name} is ${this.color}`).bind({
    name: 'Mango',
    color: 'Yellow',
  }),
}

console.log(food.getNormal())
console.log(food.getDesc())
console.log(food.getDesc2())

// ekhne undefiend asbe karon arrow funcion a etar karon holo arrow function er jiniso this nai .eta oi object er j parent ase seta k refer kroe tar mane holo glboal
// object tai tokhn oi glbola object er mdohe to name r color bole kisu nai

// Explicit binding :

function greeting() {
  console.log(`Hello, ${this.name} belongs to ${this.address}`)
}

const user = {
  name: 'tapaScript',
  address: 'All of You',
}

// Call er example
// 1️⃣ call() → Direct call with multiple arguments

// তুমি function টা সাথে সাথে execute করতে চাও,
// আর argument গুলো একে একে দাও।

function greet(greeting, punctuation) {
  console.log(`${greeting}, ${this.name}${punctuation}`)
}

const person = { name: 'Shariar' }

greet.call(person, 'Hello', '!')
// Output: Hello, Shariar!

// 🧩 2️⃣ apply() → Same as call, but takes arguments as an array

// apply মানে তুমি arguments একে একে না দিয়ে একটা array হিসেবে পাঠাও।

function greet1(greeting, punctuation) {
  console.log(`${greeting}, ${this.name}${punctuation}`)
}

greet1.apply(person, ['Hi', '!'])

// 3️⃣ bind() → Doesn’t execute immediately 😏

// এটা শুধু function আর this এর মধ্যে permanent binding তৈরি করে।
// তুমি পরে চাইলে call করতে পারো।

function greet(greetings) {
  console.log(`${greetings}, ${this.name}`)
}

const person2 = { name: 'Shariar Duke' }

const boundFunc = greet.bind(person, 'Hi')
boundFunc()
