console.log('Memoization Example')

function memorize(fn) {
  const cache = {}

  return function (...args) {
    const key = JSON.stringify(args)

    if (key in cache) {
      console.log('Cache hit:', key)
      return cache[key]
    } else {
      console.log('Cache miss:', key)
      const result = fn.apply(this, args)
      cache[key] = result
      return result // ✅ Missing part — result return korte hobe
    }
  }
}

// Example function to memoize
function slowSquare(n) {
  console.log('Calculating square...')
  return n * n
}

// Create a memoized version
const memoSquare = memorize(slowSquare)

// Calls
console.log(memoSquare(5)) // Cache miss, will calculate
console.log(memoSquare(5)) // Cache hit, will use cache
console.log(memoSquare(6)) // Cache miss again
