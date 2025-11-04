// 🔹 Debounce utility
function debounce(fn, delay) {
  let timer

  return function (...args) {
    clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}

// 🔹 Example function to debounce
function searchAPI(query) {
  console.log(`📡 Searching for: ${query} at ${new Date().toLocaleTimeString()}`)
}

// 🔹 Debounced version
const debouncedSearch = debounce(searchAPI, 1000)

// 🔹 Simulate user typing
const queries = ['R', 'Re', 'Rea', 'Reac', 'React']

queries.forEach((q, index) => {
  setTimeout(() => {
    debouncedSearch(q)
  }, index * 300) // 300ms gap between "keystrokes"
})
