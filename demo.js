let user = { name: 'tapascipt' }

const allUSers = [user]

console.log(user) // { name: 'tapascipt' }

user = null

console.log(user) // null

console.log(allUSers[0]) // { name: 'tapascipt' }
