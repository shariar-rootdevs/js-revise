// Inheritance

// ✅ Parent Class
class BankAccount {
  constructor(owner, balance = 0) {
    this.owner = owner
    this.balance = balance
  }

  deposit(amount) {
    this.balance += amount
    console.log(`${this.owner} deposited ${amount}. New balance: ${this.balance}`)
  }

  withdraw(amount) {
    if (amount > this.balance) {
      console.log('Insufficient balance')
      return
    }
    this.balance -= amount
    console.log(`${this.owner} withdrew ${amount}. New balance: ${this.balance}`)
  }
}

// ✅ Child Class: SavingsAccount (inherits from BankAccount)
class SavingsAccount extends BankAccount {
  constructor(owner, balance, interestRate) {
    super(owner, balance) // 🟢 call parent constructor
    this.interestRate = interestRate
  }

  addInterest() {
    const interest = this.balance * (this.interestRate / 100)
    this.balance += interest
    console.log(`Interest added: ${interest}. New balance: ${this.balance}`)
  }
}

// ✅ Child Class: CurrentAccount (inherits from BankAccount)
class CurrentAccount extends BankAccount {
  constructor(owner, balance, overdraftLimit) {
    super(owner, balance)
    this.overdraftLimit = overdraftLimit
  }

  // 🟡 Override parent withdraw() method
  withdraw(amount) {
    if (amount > this.balance + this.overdraftLimit) {
      console.log('Overdraft limit exceeded')
      return
    }
    this.balance -= amount
    console.log(`${this.owner} withdrew ${amount}. New balance: ${this.balance}`)
  }
}

// creating object

const dukeSavings = new SavingsAccount('Duke', 1000, 5)
dukeSavings.deposit(500)
dukeSavings.addInterest() // 💰 adds 5% interest

const dukeCurrent = new CurrentAccount('Duke', 500, 200)
dukeCurrent.withdraw(600) // ✅ allowed due to overdraft
dukeCurrent.withdraw(800) // ❌ overdraft limit exceeded

// One more example

class A {
  constructor(a1, a2) {
    this.a1 = a1
    this.a2 = a2
  }
}

class B extends A {
  constructor(a1, a2, b1, b2, b3) {
    super(a1, a2) // 🟢 Call parent (A) constructor
    this.b1 = b1
    this.b2 = b2
    this.b3 = b3
  }
}

class C extends B {
  constructor(a1, a2, b1, b2, b3, c1, c2) {
    super(a1, a2, b1, b2, b3) // 🟢 calls B’s constructor (and that calls A)
    this.c1 = c1
    this.c2 = c2
  }
}

const objC = new C('A1', 'A2', 'B1', 'B2', 'B3', 'C1', 'C2')
console.log(objC)

// Composition Example :

class CPU {
  constructor(speed) {
    this.speed = speed // GHz
  }

  process() {
    console.log(`Processing at ${this.speed} GHz`)
  }
}

class Laptop {
  constructor(cpu) {
    this.cpu = cpu // composition: Laptop has a CPU
  }

  runApp(appName) {
    this.cpu.process() // delegate to CPU
    console.log(`${appName} is running on the laptop`)
  }
}

// তৈরি করি objects
const myCPU = new CPU(3.2)
const myLaptop = new Laptop(myCPU)

myLaptop.runApp('VS Code')
