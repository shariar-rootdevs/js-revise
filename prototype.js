const user = {
  name: 'Shariar',
}

console.log(user.name) // ✅ "Shariar"

const user1 = {
  'user-address': 'Gaibandha',
  'favorite color': 'Blue',
}

console.log(user1['user-address']) // ✅ "Gaibandha"
console.log(user1['favorite color']) // ✅ "Blue"

const key = 'user-address'
console.log(user1[key]) // ✅ "Gaibandha"
