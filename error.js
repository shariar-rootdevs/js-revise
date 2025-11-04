// A perfect try

let a = 5
let b = 0

try {
  if (b === 0) {
    throw new Error('Cannot divide by zero!')
    // throw new TypeError("Invalid type provided!")
  }

  const c = a / b
  console.log('Result is', c)
} catch (error) {
  // console.log(error.message)
  console.log('My Error')
} finally {
  console.log('Programme done executiin')
}

// async error handleing
async function fetchData() {
  try {
    const res = await fetch('https://fakeurl.com')
    const data = await res.json()
    console.log(data)
  } catch (error) {
    console.log('Network error:', error.message)
  }
}

// 6. Promise error handling

// যদি .then() ব্যবহার করো, তাহলে .catch() দিয়ে handle করতে হয়:

fetch('https://fakeurl.com')
  .then((res) => res.json())
  .then((data) => console.log(data))
  .catch((err) => console.log('Error:', err.message))
  .finally(() => console.log('Done'))

// Exercise Part of the error Handeling

console.log('Reference error type')

try {
  let r = p + 50
  console.log(r)
} catch (error) {
  console.log('An error occurred:', error.name)
}

// 2. Write a function processPayment(amount) that checks if the amount is positive and not exceeding balance. If any condition fails, throw appropriate errors

function processPayment(amount) {
  let balance = 50000
  if (amount > 0 && amount <= balance) {
    balance = amount - balance
  } else {
    throw newError('this amount is too high')
  }
}

processPayment(250)

// How to create a custom error

function ValidationError(message) {
  this.name = 'ValidationError'
  this.message = message
}

function validateCitizen(age) {
  if (age < 60) {
    throw new ValidationError('You are not a senior')
  }

  return 'You are a senior citizen'
}

// invoke the function

try {
  const message = validateCitizen(45)
} catch (error) {
  console.error(`${error.name} and ${error.message}`)
}

// 3. Implement a custom error handling system for an e-commerce website that categorizes errors as

// UserError
// PaymentError
// ServerError
// EmailError

function UserError(message) {
  this.name = 'UserError'
  this.message = message
}

function PaymentError(message) {
  this.name = 'PaymentError'
  this.message = message
}

function ServerError(message) {
  this.name = 'ServerError'
  this.message = message
}

function EmailError(message) {
  this.name = 'EmailError'
  this.message = message
}

function userExecutionProblem(type) {
  if (type === 'userError') {
    throw new UserError('User Error Occured')
  } else if (type === 'paymentError') {
    throw new UserError('Payment Error Occured')
  } else if (type === 'ServerError') {
    throw new UserError('Server Error Occured')
  } else if (type === 'EmailError') {
    throw new UserError('Email Error Occured')
  } else {
    console.log('No Problem at all')
  }
}

try {
  userExecutionProblem('userError')
} catch (error) {
  console.log(error.message)
}

// This can be opimized by this

function processOrder(orderType) {
  switch (orderType) {
    case 'user':
      throw new UserError('Invalid user credentials!')
    case 'payment':
      throw new PaymentError('Payment failed: Insufficient funds!')
    case 'server':
      throw new ServerError('Server not responding!')
    case 'email':
      throw new EmailError('Email could not be sent!')
    default:
      console.log('Order processed successfully!')
  }
}

try {
  processOrder('payment') // এখানে তুমি আলাদা আলাদা টাইপ ট্রাই করতে পারো
} catch (error) {
  if (error instanceof UserError) {
    console.error('❌ User Error:', error.message)
  } else if (error instanceof PaymentError) {
    console.error('💳 Payment Error:', error.message)
  } else if (error instanceof ServerError) {
    console.error('🖥️ Server Error:', error.message)
  } else if (error instanceof EmailError) {
    console.error('📧 Email Error:', error.message)
  } else {
    console.error('⚠️ Unknown Error:', error.message)
  }
} finally {
  console.log('✅ Error handling completed.')
}
