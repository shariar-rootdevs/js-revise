const user = { name: 'Shariar' }

user = null

// An object { name: 'Shariar' } is created in heap memory.

// The variable user (stored on the stack) points to that object’s location in heap memory.

// Stack:        Heap:
// user ──────▶ { name: 'Shariar' }

// 🧠 Step 2: Reassign the variable

// user = null

// Now user no longer points to that object.

// It points to null.

// The original object { name: 'Shariar' } is no longer reachable — no variable or reference is pointing to it.

// Stack:        Heap:
// user ─▶ null   { name: 'Shariar' } ❌ (unreachable)

// ⚙️ Step 3: Garbage Collector steps in

// JavaScript has an automatic garbage collector.

// It periodically checks for objects that are no longer reachable from the running code.

// When it finds one (like our { name: 'Shariar' }), it frees that memory automatically.

// ⚠️ Step 4: Important note

// If another variable still points to that object:

// let user = { name: 'Shariar' }
// let alias = user
// user = null

// alias ─────▶ { name: 'Shariar' }
// user ─▶ null

// 🧹 In short
// Action	Effect on Memory
// Assign object to variable	Creates object in heap
// Set variable = null	Removes reference
// No references left	Garbage collector frees memory automatically

// ✅ Final takeaway:

// You cannot manually “free” memory in JavaScript.
// You only make memory eligible for garbage collection by removing all references to it (e.g. setting to null or reassigning).

// If you want, I can show a small diagram example with two objects referencing each other — showing why sometimes memory can leak if you don’t break circular references.
// Would you like that?

// weak map discussion

// 1️⃣ WeakMap — short definition

// WeakMap holo ekta special kind of Map,
// jekhane keys must be objects,
// and those objects are held weakly (arthat garbage collector jodi mone kore je ar dorkar nai, taile pura WeakMap entry automatically delete hoye jabe).

let person = { name: 'Duke' }

const weakMap = new WeakMap()
weakMap.set(person, 'Some secret info')

console.log(weakMap.has(person)) // true

// Now we remove the only reference to 'person'
person = null

// ❗ After this, 'person' object is no longer reachable
// Garbage collector will automatically remove it from memory,
// along with its entry in WeakMap

// We can't directly see it (because GC timing is unpredictable)

// Stack                     Heap
// ───────                   ──────────────────────────────
// person ───▶ 0x100B ───▶ { name: "Duke" }
// weakMap ─▶ (0x100B → "Some secret info")

// After person = null:
// (person pointer gone ❌)

// GC: "Hmm, 0x100B ke keu refer kortese na...
// WeakMap-er key weakly held, so eta o tule nei 👋"

// 💡 4️⃣ Why WeakMap useful?

// Eta mainly use hoy memory-sensitive situation e:

// jekhane tumi kono DOM element or object ke track korte chao,
// but tumi chao GC automatic free kore dite jodi eta ar dorkar na hoy.

// Example:

// const cache = new WeakMap()

// function processUser(user) {
//   if (!cache.has(user)) {
//     const result = heavyComputation(user)
//     cache.set(user, result)
//   }
//   return cache.get(user)
// }

// let user = { name: "Duke" }
// processUser(user)

// Now when user = null,
// the entry in WeakMap automatically gets removed
