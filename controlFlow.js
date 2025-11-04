// Exception One
const fruit = 'banana'
switch (fruit) {
  case 'apple':
  case 'banana':
  case 'mango':
    console.log('This is a sweet fruit')
    break

  default:
    console.log('Not any fruit')
}

// Exception Two

const score = 85
switch (false) {
  case score >= 90:
    console.log('Excellent')
    break
  case score >= 80:
    console.log('Good')
    break
  case score >= 70:
    console.log('Average')
    break
  default:
    console.log('Fail')
}

// Eception Three

function getMessage(status) {
  switch (status) {
    case 'Pending':
      return 'Your request is Pending'

    case 'Success':
      return 'Your request has been successed'

    case 'Error':
      return 'Something went wrong'

    default:
      return 'Unknown Error'
  }
}

const result = getMessage('Pending')
console.log(result)

// Nested swtich case

const role = 'customer'
const action = 'delete'

switch (role) {
  case 'admin':
    switch (action) {
      case 'delete':
        console.log('Delete EveryThing')
        break

      case 'view':
        console.log('Only View Access')
        break
    }
    break

  case 'customer':
    switch (action) {
      case 'delete':
        console.log('Delete only your picture')
    }
}

const color = 'red'

switch (color) {
  case 'blue':
    console.log('Blue')
  case 'red':
    console.log('Red')
  case 'green':
    console.log('Green')
}

// red and green dutai prinnt hbe karon Red milse tar mane er porer sob gulai milbe

const num = 2

switch (num) {
  case 1:
  case 2:
    console.log('One or Two')
  case 3:
    console.log('Three')
    break
  default:
    console.log('Default')
}

// ans one or Two and Three

// Rajan goes to the Axis bank ATM. He enters an amount to withdraw. The ATM only allows multiples of 500. Print “Withdrawal successful” if valid, otherwise print “Invalid amount”.

const amount = 1500

switch (0) {
  case amount % 500:
    console.log('With Drawl Successful')
    break

  default:
    console.log('Not successful')
}

// Write a simple calculator that takes an operator (+, -, , /, %) as input, and performs the operation on two numbers. Print the output on the console.

function calculator(operator) {
  const a = 5
  const b = 5
  switch (operator) {
    case '+':
      return a + b

    case '-':
      return a - b

    case '/':
      return a / b

    case '%':
      return a % b
  }
}

const results = calculator('+')

console.log(results)

// 4. Pay for your movie ticket
// Imagine, the INOX charges ticket prices based on age:

const myAge = 25

if (myAge < 18) {
  console.log('Pay Price here $3')
} else if (myAge >= 18 && myAge <= 60) {
  console.log('Pay Price here $10')
} else {
  console.log('Pay Price here $8')
}

// 5. Horoscope Sign Checker
// Write a program that prints the zodiac sign(Aries, Taurus, Gemini, etc.) based on a person’s birth month. Make it month bases, not date based. Like March and April borns are Aries, Aplil and May born are Taurus, and so on. Do not use if-else.

const birthMonth = 'April'

switch (birthMonth) {
  case 'March':
  case 'April':
    console.log('Aries')
    break

  case 'April':
  case 'May':
    console.log('Taurus')
    break

  // add remaining months...
  default:
    console.log('Unknown month')
}

// 6. Which Triangle?
// A triangle has 3 sides. A Triangle type is determined by its sides:

// All sides equal is called, Equilateral Triangle.
// Two sides equal is called, Isosceles Triangle.
// All sides different is called, Scalene Triangle.
// Take the sides of a triangle as input and write a program to determine the triangle type. Change the inputs everytime manually to see if the output changes correctly.

const side1 = 2
const sideb = 5
const sidec = 5

if (side1 === sideb) {
  if (sideb === sidec) {
    console.log('Equilateral Trianagle')
  } else {
    console.log('Isoscales Trianagle')
  }
} else if (side1 === sidec) {
  if (side1 === sideb) {
    console.log('Equivalent Triangle')
  }
} else if (sideb === sidec) {
  if (side1 === sideb) {
    console.log('Equivalent Triangle')
  } else {
    console.log('Isoscales Trianagle')
  }
} else {
  console.log('Scalene Triangle.')
}

const a = 2
const b = 5
const c = 5

if (a === b && b === c) {
  console.log('Equilateral Triangle')
} else if (a === b || b === c || a === c) {
  console.log('Isosceles Triangle')
} else {
  console.log('Scalene Triangle')
}
