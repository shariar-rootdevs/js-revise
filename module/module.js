let obj = {
  name: 'shariar',
  exports: {},
}

obj.exports.a = 5

console.log(obj)

obj.exports = 10

console.log(obj)

// 1️⃣ প্রথম step:
// obj.exports.a = 5;

// obj.exports এখনও empty object

// আমরা a property add করলাম → obj হয়ে গেল:

// {
//   name: 'shariar',
//   exports: { a: 5 }
// }

// অন্য file থেকে import করলে, exports এখন একটা object → destructuring করা সম্ভব

// 2️⃣ দ্বিতীয় step:

// obj.exports = 10;

// এখানে আমরা পুরো exports object replace করে দিলাম number 10 দিয়ে

// এখন obj হয়ে গেল:

// {
//   name: 'shariar',
//   exports: 10
// }

// এখন exports object নেই, এটা শুধু number

// তাই import বা destructuring আর object হিসেবে করা যাবে না

// 3️⃣ Key point

// module.exports (বা তোমার analogy obj.exports) মূলত একটা object হিসেবে থাকে

// যদি তুমি direct replace করো → আর object না, অন্য file এ import করলে যে value replace করেছো তাই যাবে

// CommonJS এর ক্ষেত্রে:
