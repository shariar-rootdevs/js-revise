function toDo() {
  var task = 'Learning 40 days of js'
  console.log(task)
}

toDo()

var count = 10

function outer() {
  var count = 20

  function inner() {
    var count = 30
    console.log(count) // 30
  }

  inner()
  console.log(count) //20
}

outer()

console.log(count) // 10 karon ekdom outer side a count er value ase holo 10

// ekhne amra jeta dekhslm seta holo      console.log(count) // 30 ei line a 30 print korar nno amra dekhse j oi scope a count er value assign kroa ase naki and dekalm
// has ektu upore declare kora ase seta holo count = 30 so eta amra print kre dise

// and then    console.log(count) //20 ei line a 20 print er kaonr holo amra dkehse j oi function scope a upre koi er value assign kora ase and dkhelm seta holo
//  count = 20 so amra pabo holo 20

let message = 'I am doing great'

function situation() {
  let message = 'I am not doing great'
  console.log(message)

  // ei j ekhne j kaj ta hosche inner variable ta outer varaible er name take replace kore dilo etai asole variable shadowing
}

situation()

console.log(message)
