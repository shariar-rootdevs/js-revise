// ekhen amra array and object er pase  pase aro koyekta data strucure sekhebo egula k bola hoy map , set , then weakMap , WeakSet

// Recap of Array and Object

const obj = { name: 'Shariar', ag: 28 }
obj.name = 'Duke'

const arr = [1, 2, 3, 4]

// Map in js , Map is collection of key value pairs.  Map er type j kno kisu hote pare string hote hbe na. map er element order a thake. and then

const map = new Map([
  ['name', 'Tpapascript'],
  ['type', 'Youtube'],
  ['ownder', 'Tapas'],
])
console.log(map)

// r ekta way holo

const map1 = new Map()
map1.set('name', 'shariar')
map1.set('address', 'Rangpur')
map1.set('isMarried', true)

console.log(map1)

// Amra eki property duibar lekhte parebo na

console.log('Name value is map', map.get('name'))

// map er key jkno kisu hote pare ...

const funMap = new Map()

funMap.set(560, 'My House Number')
funMap.set(true, 'Yes I love teaching')
let tobj = { name: 'Tapas' }
funMap.set(obj, true)

console.log(funMap)

//

const myDetails = {}

myDetails[560] = 'My House Number'

console.log(myDetails)

// size
console.log(funMap.size)

// has
console.log(funMap.has(560))

// delete
funMap.delete(560)
console.log(funMap)

// clear
funMap.clear()
console.log(funMap)

// iterate the map . map k amra iterate korbo kivbe

const ageMap = new Map([
  ['jack', 20],
  ['Alan', 34],
  ['Bill', 10],
  ['Sam', 9],
])

// Get All the keys

console.log('All Keys here are', ageMap.keys())

// const mitr = ageMap.keys()
const mitr = [...ageMap.keys()]

mitr.forEach((item) => {
  console.log(item)
})

// ei code ta broswer a cholbe but eta node environment a dibe error . error dawar karon holo ageMap.keys() direct array return kroe na eta ekta iterator return kore
// iterrator er mane holo eta ekta ekta kore jinis return kore doesn't mean holo eta ek jaygay array er moto return kore so node env te run krole o array er moto ota ek jaygay joma kore na

// tai amader ei line takeke ektu alad kore lekhet hbe ei lien ta  const mitr = ageMap.keys()

// const mitr = [...ageMap.keys()] evbe lekhle amra ekta array er modhe jinis gula store krote parbo

// Convertion

const address = {
  shariar: 'Bangladesh',
  mahamud: 'Gaibandha',
  duke: 'Bangladesh',
}

// ei object take ami kivbe map a convert korte pare

console.log(Object.entries(address))

const addressDetailsMap = new Map(Object.entries(address))

console.log('New map is', addressDetailsMap) // object to map convertion done

// Ekhn amra ekta map theke ekta object a convert kore felbo dekhe seta kmne kora jay

const newObj = Object.fromEntries(addressDetailsMap)

console.log('The new object from the map is', newObj)

// map theke amra array te convert korbo kivbe seta amra dekhbo

const grocessry = new Map()

grocessry.set('milk', 200)
grocessry.set('tea', 300)
grocessry.set('cofee', 500)

console.log('Array form map is', [...grocessry])
