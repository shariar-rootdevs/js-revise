// console.log('name is', name)

var name

name = 'Tom'

console.log('name is', name)

// nicher example a tempral dead zone error asbe

// try {
//   console.log(a) // ❌ ReferenceError: Cannot access 'a' before initialization
//   let a = 10
// } catch (err) {
//   console.log('Error caught:', err.message)
// }

// console.log('name is', name)

// Function hoisting er example niche

chase()

function chase() {
  console.log('Tom Chase Jerry')

  caught()

  // Invode a funcction
}

function caught() {
  console.log('Tom Caught Jerry')
}

// Note : ekhne function hoisting er kno problem nai karon ta holo createing phase a jeta hoy seta holo function ta memory te address kore thake so er value kisu assing korar
// dorkar pore na tai call korar somoy function to memory te ase just call kroe dawa tai no prblem but nicher ta prblem korboe

fun()

var fun = function printMe() {
  console.log('Prinf')
}

// ekhne karon fun age call kora hoise execturion createion phase a var memoeryt te assing hoy but value to thake undefiend tai fun call kroe dible hbe na

// creation phsae a amader ekta fun name variable create hbe and fun vairble ta var dia declare kora tar er mdohe undefined assgin hbe . but execution state a gia dekhbe
// j ekta varialbe call kore dise . Kaonr fun er modhe amra j function ta pss krose oi jinis ta assign hbe onk pore execution state a bujcho
