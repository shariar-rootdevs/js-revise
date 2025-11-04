// sample closure funciton , and this is perfrect clouse becaue the inner function is using the variable of the outer function and the outer function has done executiong
function outer() {
  let name = 'Shariar'

  // As this function cna access the varibale which is outer of this function so we can call it closure
  return function inner() {
    console.log('can I access the outer variable', name)
  }
}

outer()

const inner = outer()

inner()

// This is alos closure but not parsistant becasue the inner function is using the variable of outer function but the outer hasn't done yet
function outer1() {
  let name = 'Shariar'

  // As this function cna access the varibale which is outer of this function so we can call it closure
  function inner1() {
    console.log('can I access the outer variable', name)
  }

  inner1()
}

outer1()

// const inner = outer()

// inner()

function outerCount() {
  let count = 0

  return function innerCount() {
    count++
    console.log(count)
  }
}

const inner2 = outerCount()
inner2() //1
inner2() //2
inner2() //3

// ekhne innerCount function ta tar outerCount function er value ta always mone rahse tai joto bar functon ta call hosche toobar value ta update hosche
