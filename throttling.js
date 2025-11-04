// Throttle function
function throttle(func, delay) {
  let lastCall = 0
  return function (...args) {
    const now = Date.now()
    if (now - lastCall >= delay) {
      lastCall = now
      func(...args)
    }
  }
}

// Example function we want to throttle
function logMessage(message) {
  console.log('Here this is throttling example 👉', message, new Date().toLocaleTimeString())
}

// Make a throttled version of logMessage
const throttledLog = throttle(logMessage, 2000) // প্রতি 2 সেকেন্ডে একবার করে কল হবে

// Simulate user actions (fast input typing বা বারবার call করা)
let count = 0
const interval = setInterval(() => {
  count++
  throttledLog(`User typing ${count}`)
  if (count === 10) clearInterval(interval) // ১০ বার পর থামিয়ে দিচ্ছি
}, 300) // প্রতি 300ms পর পর user টাইপ করছে বলে ধরো
