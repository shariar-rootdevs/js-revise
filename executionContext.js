var name = 'Tom'

function sayName() {
  console.log(global.name)
}

console.log(module.exports.name)

sayName()
