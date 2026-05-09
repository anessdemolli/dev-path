import type { Lesson } from './types'

export const javascriptLessons: Lesson[] = [
  {
    id: 'js-closures',
    slug: 'closures',
    title: 'Closures — The Most Important Concept in JavaScript',
    description: 'Understand closures deeply: what they are, how they work under the hood, and how every senior developer uses them daily.',
    difficulty: 'intermediate',
    readingTime: 12,
    xp: 80,
    prerequisites: ['functions', 'scope'],
    tags: ['closures', 'scope', 'functions', 'memory'],
    keyTakeaways: [
      'A closure is a function that remembers the variables from the scope where it was created',
      'Closures enable data privacy — the only way to access the variable is through the returned function',
      'Every function in JavaScript is a closure — it captures its surrounding scope',
      'Closures power: module pattern, event handlers, memoization, currying, and factory functions',
      'Watch out for closures in loops — use let instead of var or you\'ll capture the same reference',
    ],
    nextLesson: 'event-loop',
    sections: [
      {
        type: 'text',
        content: `A closure is one of those concepts that separates developers who "know JavaScript" from those who truly **understand** it. Once you get closures, a large chunk of JavaScript patterns suddenly make sense — including how module systems work, why React hooks work the way they do, and how to write truly private state.`,
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'The definition',
        content: 'A **closure** is a function that has access to its outer (enclosing) scope even after the outer function has returned. The function "closes over" the variables it needs.',
      },
      {
        type: 'text',
        title: 'Start with scope',
        content: `Before closures make sense, you need to be rock solid on **lexical scope**: a function can always see the variables defined in the scope where it was *written*, not where it was *called*. Let's see this:`,
      },
      {
        type: 'code',
        lang: 'javascript',
        filename: 'scope.js',
        code: `const name = "Alice"

function greet() {
  // 'name' is visible here because greet() was written in the same scope
  console.log("Hello, " + name)
}

greet() // "Hello, Alice"

// Even if you call greet from somewhere else, it still sees 'name'
function callLater(fn) {
  const name = "Bob" // This name is in a DIFFERENT scope
  fn()              // But greet() still uses the outer 'Alice', not 'Bob'
}

callLater(greet) // Still "Hello, Alice" — lexical scope!`,
      },
      {
        type: 'text',
        title: 'Your first closure',
        content: `Now let's see the magic. What happens when a function is *defined inside another function* — and then returned?`,
      },
      {
        type: 'code',
        lang: 'javascript',
        filename: 'first-closure.js',
        code: `function makeCounter() {
  let count = 0  // This variable is "closed over"

  return function() {
    count++        // Accesses 'count' from the outer scope
    return count
  }
}

const counter = makeCounter()
// makeCounter() has returned — but 'count' is NOT garbage collected!
// The inner function still holds a reference to it.

console.log(counter()) // 1
console.log(counter()) // 2
console.log(counter()) // 3

// Make a second, independent counter
const counter2 = makeCounter()
console.log(counter2()) // 1 — its OWN count variable
console.log(counter())  // 4 — original counter continues`,
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Why does count survive?',
        content: `JavaScript's garbage collector removes variables when nothing references them anymore. Even though \`makeCounter()\` has finished, the **inner function still holds a reference** to \`count\`. So \`count\` stays in memory. The inner function and its reference to \`count\` together form the closure.`,
      },
      {
        type: 'text',
        title: 'Real use case: Data Privacy (the Module Pattern)',
        content: `JavaScript has no \`private\` keyword in its classic form. Closures solve this — you can create variables that are completely inaccessible from outside:`,
      },
      {
        type: 'code',
        lang: 'javascript',
        filename: 'bank-account.js',
        code: `function createBankAccount(initialBalance) {
  // 'balance' is PRIVATE — no external code can access it directly
  let balance = initialBalance
  let transactionHistory = []

  return {
    deposit(amount) {
      if (amount <= 0) throw new Error("Amount must be positive")
      balance += amount
      transactionHistory.push({ type: "deposit", amount, balance })
      return balance
    },

    withdraw(amount) {
      if (amount > balance) throw new Error("Insufficient funds")
      balance -= amount
      transactionHistory.push({ type: "withdraw", amount, balance })
      return balance
    },

    getBalance() {
      return balance  // Read-only access — can't set directly
    },

    getHistory() {
      return [...transactionHistory]  // Copy, not original
    }
  }
}

const account = createBankAccount(1000)
account.deposit(500)   // 1500
account.withdraw(200)  // 1300
account.getBalance()   // 1300

// This is IMPOSSIBLE — 'balance' is private to the closure:
account.balance        // undefined
account.balance = 999  // Does nothing to the real balance`,
      },
      {
        type: 'text',
        title: 'Closures in loops — the classic gotcha',
        content: `This is where most beginners get burned. Classic interview question — what does this print?`,
      },
      {
        type: 'code',
        lang: 'javascript',
        filename: 'loop-gotcha.js',
        code: `// ❌ Classic bug — using var in a loop
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100)
}
// Prints: 3, 3, 3 — NOT 0, 1, 2!
// Why? var is function-scoped, so all three closures share
// the SAME 'i'. By the time the timeouts fire, the loop
// is done and i === 3.

// ✅ Fix 1: use let (block-scoped — creates a new i per iteration)
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100)
}
// Prints: 0, 1, 2 ✓

// ✅ Fix 2: Create a new scope manually (works with var too)
for (var i = 0; i < 3; i++) {
  ((j) => {
    setTimeout(() => console.log(j), 100)
  })(i)  // IIFE captures the current value of i
}
// Prints: 0, 1, 2 ✓`,
      },
      {
        type: 'text',
        title: 'Memoization with closures',
        content: `One of the most powerful patterns: caching expensive computation results inside a closure.`,
      },
      {
        type: 'code',
        lang: 'javascript',
        filename: 'memoize.js',
        code: `function memoize(fn) {
  const cache = {}  // Closed over by the returned function

  return function(...args) {
    const key = JSON.stringify(args)

    if (key in cache) {
      console.log("Cache hit!")
      return cache[key]
    }

    const result = fn.apply(this, args)
    cache[key] = result
    return result
  }
}

// Expensive fibonacci (naive recursive, O(2^n))
function fib(n) {
  if (n <= 1) return n
  return fib(n - 1) + fib(n - 2)
}

const fastFib = memoize(fib)
fastFib(40)  // Slow first time
fastFib(40)  // "Cache hit!" — instant

// Real-world: memoize API calls
const fetchUser = memoize(async (id) => {
  const res = await fetch(\`/api/users/\${id}\`)
  return res.json()
})`,
      },
      {
        type: 'text',
        title: 'Currying and partial application',
        content: `Closures power **currying** — transforming a multi-argument function into a chain of single-argument functions. Extremely common in functional programming.`,
      },
      {
        type: 'code',
        lang: 'javascript',
        filename: 'currying.js',
        code: `// Curried add function
const add = (a) => (b) => a + b

const add5 = add(5)   // Returns a closure that remembers a=5
add5(3)  // 8
add5(10) // 15

// More practical: curried API caller
const apiCall = (baseUrl) => (endpoint) => (method) => async (body) => {
  const res = await fetch(baseUrl + endpoint, {
    method,
    body: body ? JSON.stringify(body) : undefined,
    headers: { 'Content-Type': 'application/json' }
  })
  return res.json()
}

const api = apiCall('https://api.myapp.com')
const usersApi = api('/users')
const getUsers = usersApi('GET')
const createUser = usersApi('POST')

// Now extremely clean to use:
const users = await getUsers()
const newUser = await createUser({ name: 'Alice', email: 'alice@example.com' })`,
      },
      {
        type: 'quiz',
        question: 'What will this code print?\n\nfunction outer() {\n  let x = 10\n  function inner() { return x * 2 }\n  x = 20\n  return inner\n}\nouter()()',
        choices: ['20', '40', 'undefined', 'Error'],
        answer: 1,
        hint: 'The closure captures a *reference* to x, not its value at the time inner() was defined. When inner() runs, x is already 20.',
      },
      {
        type: 'exercise',
        title: 'Build a rate limiter',
        task: `Write a function \`createRateLimiter(limit, windowMs)\` that returns a function. The returned function should accept a callback and run it — but only if the limit hasn't been exceeded in the current time window. Use closures to store the call count and window start time.

Example:
const limiter = createRateLimiter(3, 1000) // max 3 calls per second
limiter(() => console.log("called")) // called
limiter(() => console.log("called")) // called
limiter(() => console.log("called")) // called
limiter(() => console.log("called")) // blocked (limit reached)`,
        hint: 'You need to close over: a call count, the window start time. Reset count when Date.now() - windowStart > windowMs.',
      },
    ],
  },
  {
    id: 'js-event-loop',
    slug: 'event-loop',
    title: 'The Event Loop — How JavaScript Actually Works',
    description: 'Master the JavaScript runtime: call stack, Web APIs, callback queue, microtask queue, and exactly why async code behaves the way it does.',
    difficulty: 'intermediate',
    readingTime: 15,
    xp: 100,
    prerequisites: ['closures', 'callbacks'],
    tags: ['event-loop', 'async', 'concurrency', 'promises'],
    keyTakeaways: [
      'JavaScript is single-threaded — only one thing runs at a time',
      'The call stack runs synchronous code. When it\'s empty, the event loop checks the queues',
      'Microtasks (Promises, queueMicrotask) always run BEFORE macrotasks (setTimeout, setInterval)',
      'Never block the call stack — long sync operations freeze the entire UI',
      'async/await is syntactic sugar over Promises — it doesn\'t create threads',
    ],
    prevLesson: 'closures',
    nextLesson: 'promises-deep-dive',
    sections: [
      {
        type: 'text',
        content: `JavaScript is **single-threaded** — it can only execute one thing at a time. Yet somehow it handles HTTP requests, user clicks, timers, and DOM updates without freezing. How? The **event loop**. This is the most important runtime concept you need to truly understand JavaScript.`,
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'The key components',
        content: `**Call Stack** — where your JS code runs (LIFO: last in, first out)\n\n**Heap** — unstructured memory where objects live\n\n**Web APIs** (in browsers) — timer, fetch, DOM events — handled by the browser, not JS\n\n**Callback Queue** (macrotask queue) — setTimeout, setInterval callbacks wait here\n\n**Microtask Queue** — Promise .then/.catch, queueMicrotask — higher priority than callback queue\n\n**Event Loop** — constantly checks: "Is the call stack empty? If yes, move tasks from the queues."`,
      },
      {
        type: 'code',
        lang: 'javascript',
        filename: 'event-loop-order.js',
        code: `console.log("1 — sync")  // Runs immediately (call stack)

setTimeout(() => {
  console.log("2 — setTimeout")  // Macrotask — runs last
}, 0)

Promise.resolve().then(() => {
  console.log("3 — Promise microtask")  // Microtask — runs before setTimeout
})

queueMicrotask(() => {
  console.log("4 — queueMicrotask")  // Also a microtask
})

console.log("5 — sync")  // Runs immediately (call stack)

// Output order:
// 1 — sync
// 5 — sync
// 3 — Promise microtask
// 4 — queueMicrotask
// 2 — setTimeout`,
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Microtasks before macrotasks — always',
        content: 'After every task (and after each line of sync code), the browser drains the **entire microtask queue** before picking up the next macrotask. This means if your Promise callback schedules another Promise, that runs before any setTimeout too.',
      },
      {
        type: 'code',
        lang: 'javascript',
        filename: 'call-stack.js',
        code: `// Visualizing the call stack
function multiply(a, b) {
  return a * b        // Frame 3 pushed, returns, popped
}

function square(n) {
  return multiply(n, n)  // Frame 2 pushed
}

function printSquare(n) {
  const result = square(n)   // Frame 1 pushed
  console.log(result)        // Frame 4 pushed, popped
}

printSquare(5)

// Call stack sequence:
// [] → [printSquare] → [printSquare, square] → [printSquare, square, multiply]
// → [printSquare, square] → [printSquare] → [printSquare, console.log] → []`,
      },
      {
        type: 'text',
        title: 'What "blocking the call stack" means',
        content: `If you run a long synchronous operation, the call stack never empties, the event loop never gets to run tasks, and **the entire page freezes**. This is why you never do CPU-heavy work synchronously in the main thread:`,
      },
      {
        type: 'code',
        lang: 'javascript',
        filename: 'blocking.js',
        code: `// ❌ BAD: Blocking the main thread
function blockFor3Seconds() {
  const start = Date.now()
  while (Date.now() - start < 3000) {
    // Spinning — nothing else can run for 3 seconds
    // No clicks, no renders, no async callbacks
  }
}

document.querySelector('button').addEventListener('click', () => {
  blockFor3Seconds()  // Page freezes for 3 seconds
})

// ✅ GOOD: Use Web Workers for CPU-heavy work
const worker = new Worker('heavy-calc.js')
worker.postMessage({ data: largeDataset })
worker.onmessage = (e) => console.log("Result:", e.data)
// Main thread stays free — UI stays responsive

// ✅ Also good: break work into chunks with setTimeout
function processChunk(items, index = 0) {
  const CHUNK_SIZE = 100
  const chunk = items.slice(index, index + CHUNK_SIZE)
  chunk.forEach(processItem)

  if (index + CHUNK_SIZE < items.length) {
    // Yield to the event loop between chunks
    setTimeout(() => processChunk(items, index + CHUNK_SIZE), 0)
  }
}`,
      },
      {
        type: 'text',
        title: 'async/await is NOT threading',
        content: `The biggest misconception: \`async/await\` does NOT make code run in parallel. It just pauses the current async function and lets other code run while awaiting. JavaScript is still single-threaded.`,
      },
      {
        type: 'code',
        lang: 'javascript',
        filename: 'async-await-desugared.js',
        code: `// async/await is EXACTLY equivalent to Promise chains
// These two functions do IDENTICAL things:

// Version 1: async/await
async function fetchUserData(id) {
  const user = await fetchUser(id)
  const posts = await fetchPosts(user.id)
  return { user, posts }
}

// Version 2: Promise chain (what the runtime actually does)
function fetchUserData(id) {
  return fetchUser(id).then((user) => {
    return fetchPosts(user.id).then((posts) => {
      return { user, posts }
    })
  })
}

// Both run sequentially (fetchPosts waits for fetchUser)
// To run IN PARALLEL, you need Promise.all:
async function fetchUserDataParallel(id) {
  const user = await fetchUser(id)
  // These two fire simultaneously:
  const [posts, followers] = await Promise.all([
    fetchPosts(user.id),
    fetchFollowers(user.id)
  ])
  return { user, posts, followers }
}`,
      },
      {
        type: 'code',
        lang: 'javascript',
        filename: 'event-loop-promises.js',
        code: `// Deep dive: exactly when does .then() run?
console.log("start")

const p = new Promise((resolve) => {
  console.log("Promise executor")  // Runs SYNCHRONOUSLY!
  resolve("done")
})

p.then((val) => {
  console.log(".then:", val)  // Microtask — runs after current sync code
})

console.log("end")

// Output:
// start
// Promise executor  ← synchronous! executor runs immediately
// end
// .then: done       ← microtask, runs after sync completes

// This surprises many developers:
async function example() {
  console.log("A")
  await null        // Even awaiting null yields to microtask queue
  console.log("B")
}

console.log("before")
example()
console.log("after")

// Output:
// before
// A
// after   ← runs before B because await yields
// B`,
      },
      {
        type: 'quiz',
        question: 'What is the output order?\n\nsetTimeout(() => console.log("A"), 0)\nPromise.resolve().then(() => console.log("B"))\nconsole.log("C")',
        choices: ['A, B, C', 'C, A, B', 'C, B, A', 'B, C, A'],
        answer: 2,
        hint: 'Synchronous code (C) runs first. Then microtasks (B — Promise). Then macrotasks (A — setTimeout).',
      },
    ],
  },
  {
    id: 'js-prototypes',
    slug: 'prototypes',
    title: 'Prototypes & the Prototype Chain',
    description: 'How JavaScript\'s inheritance actually works under the hood — prototypes, __proto__, Object.create, and how ES6 classes are just syntactic sugar.',
    difficulty: 'advanced',
    readingTime: 14,
    xp: 90,
    prerequisites: ['closures', 'objects'],
    tags: ['prototypes', 'oop', 'inheritance', 'classes'],
    keyTakeaways: [
      'Every object has a [[Prototype]] (accessible via __proto__ or Object.getPrototypeOf)',
      'Property lookup walks up the chain: own properties → prototype → prototype\'s prototype → null',
      'Functions have a .prototype property — instances get their [[Prototype]] set to it when using new',
      'ES6 classes are syntactic sugar over prototypes — no new runtime concept',
      'Object.create(proto) creates an object with an explicit prototype — the cleanest inheritance pattern',
    ],
    prevLesson: 'event-loop',
    sections: [
      {
        type: 'text',
        content: `JavaScript's object system is prototype-based, not class-based at its core (despite the \`class\` syntax). Understanding prototypes is what separates developers who fight JavaScript from those who use its true power. It also explains every "why does this work?" question about methods, inheritance, and object behavior.`,
      },
      {
        type: 'code',
        lang: 'javascript',
        filename: 'prototype-chain.js',
        code: `// Every object has a hidden [[Prototype]] link
const obj = { x: 1 }

// You can see it via:
Object.getPrototypeOf(obj)  // Object.prototype
// or (older, not recommended in prod):
obj.__proto__               // Object.prototype

// When you access obj.toString(), JS does this:
// 1. Does obj have own property 'toString'? No
// 2. Look in obj's prototype (Object.prototype) — found it!
obj.toString() // "[object Object]"

// The chain: obj → Object.prototype → null
// null is the end of every prototype chain

const arr = [1, 2, 3]
// arr → Array.prototype → Object.prototype → null
// That's why arrays have .push, .map etc. — they're on Array.prototype

arr.hasOwnProperty('push')  // false — 'push' is on Array.prototype
arr.hasOwnProperty('0')     // true — array elements are own properties`,
      },
      {
        type: 'code',
        lang: 'javascript',
        filename: 'constructor-functions.js',
        code: `// Before ES6 classes, this was how "classes" were written:
function Animal(name, sound) {
  // Properties on the instance itself
  this.name = name
  this.sound = sound
}

// Methods on the shared prototype (efficient — one copy for all instances)
Animal.prototype.speak = function() {
  return \`\${this.name} says \${this.sound}!\`
}

Animal.prototype.toString = function() {
  return \`Animal(\${this.name})\`
}

const dog = new Animal("Rex", "woof")
const cat = new Animal("Luna", "meow")

dog.speak() // "Rex says woof!"
cat.speak() // "Luna says meow!"

// The 'new' keyword does 4 things:
// 1. Creates a new empty object {}
// 2. Sets its [[Prototype]] to Animal.prototype
// 3. Runs Animal() with 'this' = the new object
// 4. Returns the new object (unless constructor returns an object)

// Verify the prototype link:
Object.getPrototypeOf(dog) === Animal.prototype  // true
dog instanceof Animal  // true`,
      },
      {
        type: 'code',
        lang: 'javascript',
        filename: 'inheritance.js',
        code: `// Prototypal inheritance: Dog extends Animal
function Animal(name) {
  this.name = name
}
Animal.prototype.breathe = function() {
  return \`\${this.name} breathes\`
}

function Dog(name, breed) {
  Animal.call(this, name)  // Call parent constructor
  this.breed = breed
}

// Set up the prototype chain: Dog.prototype → Animal.prototype
Dog.prototype = Object.create(Animal.prototype)
Dog.prototype.constructor = Dog  // Fix constructor reference

Dog.prototype.bark = function() {
  return \`\${this.name} (\${this.breed}) barks!\`
}

const rex = new Dog("Rex", "German Shepherd")
rex.bark()    // "Rex (German Shepherd) barks!"
rex.breathe() // "Rex breathes" — inherited from Animal.prototype!

// ES6 class syntax is EXACTLY the same thing under the hood:
class AnimalClass {
  constructor(name) { this.name = name }
  breathe() { return \`\${this.name} breathes\` }
}

class DogClass extends AnimalClass {
  constructor(name, breed) {
    super(name)  // = Animal.call(this, name)
    this.breed = breed
  }
  bark() { return \`\${this.name} barks!\` }
}

// Same prototype chain! class is just cleaner syntax.`,
      },
      {
        type: 'code',
        lang: 'javascript',
        filename: 'object-create.js',
        code: `// Object.create() — the cleanest way to use prototypes directly
const vehicleProto = {
  start() { return \`\${this.make} starting...\` },
  stop()  { return \`\${this.make} stopped.\` },
  toString() { return \`\${this.make} \${this.model} (\${this.year})\` }
}

function createVehicle(make, model, year) {
  // Create object with vehicleProto as its [[Prototype]]
  const vehicle = Object.create(vehicleProto)
  vehicle.make = make
  vehicle.model = model
  vehicle.year = year
  return vehicle
}

const tesla = createVehicle("Tesla", "Model 3", 2024)
tesla.start()    // "Tesla starting..."
tesla.toString() // "Tesla Model 3 (2024)"

// Object.create(null) — object with NO prototype
const pureMap = Object.create(null)
pureMap.key = "value"
// No inherited properties — perfect for use as a plain dictionary
// Won't have .toString, .hasOwnProperty, etc.`,
      },
    ],
  },
  {
    id: 'js-promises-deep',
    slug: 'promises-deep-dive',
    title: 'Promises — Complete Deep Dive',
    description: 'Everything about Promises: how they work internally, chaining, error handling, Promise combinators, and the patterns every senior JS dev knows.',
    difficulty: 'intermediate',
    readingTime: 16,
    xp: 95,
    prerequisites: ['event-loop'],
    tags: ['promises', 'async', 'error-handling', 'combinators'],
    keyTakeaways: [
      'A Promise is an object representing an eventual value: pending → fulfilled or rejected',
      '.then() always returns a new Promise — this is what makes chaining work',
      'Errors propagate down the chain until a .catch() handles them',
      'Promise.all fails fast; Promise.allSettled never fails; Promise.race returns first',
      'Always handle rejections — unhandled rejections crash Node.js and warn in browsers',
    ],
    prevLesson: 'event-loop',
    sections: [
      {
        type: 'text',
        content: `Promises are JavaScript's solution to "callback hell" and the foundation of all modern async code. Even if you only write async/await, you need to understand Promises deeply — async/await is just syntax on top of them, and the hard bugs come from not understanding the underlying model.`,
      },
      {
        type: 'code',
        lang: 'javascript',
        filename: 'promise-states.js',
        code: `// A Promise has 3 states: pending → fulfilled | rejected
// Once settled (fulfilled or rejected), it NEVER changes state

const p = new Promise((resolve, reject) => {
  // This executor function runs SYNCHRONOUSLY
  // You call resolve() to fulfill or reject() to reject

  setTimeout(() => {
    const success = Math.random() > 0.5

    if (success) {
      resolve({ data: "Here's your data" })  // Fulfilled!
    } else {
      reject(new Error("Something went wrong"))  // Rejected!
    }
  }, 1000)
})

// Chaining handlers:
p.then((value) => {
  // Runs if fulfilled
  console.log(value.data)
}).catch((error) => {
  // Runs if rejected
  console.error(error.message)
}).finally(() => {
  // Runs always — good for cleanup
  console.log("Done (regardless of success/failure)")
})`,
      },
      {
        type: 'code',
        lang: 'javascript',
        filename: 'promise-chaining.js',
        code: `// .then() returns a NEW Promise — this enables chaining
// The return value of each .then() becomes the next .then()'s input

fetch('/api/user/1')
  .then((response) => {
    // Transform the response — return value passed to next .then()
    if (!response.ok) throw new Error(\`HTTP \${response.status}\`)
    return response.json()  // Returns a Promise — chain waits for it
  })
  .then((user) => {
    console.log("Got user:", user.name)
    return fetch(\`/api/posts?userId=\${user.id}\`)  // Another async step
  })
  .then((response) => response.json())
  .then((posts) => {
    console.log(\`User has \${posts.length} posts\`)
    return { user, posts }  // Final value
  })
  .catch((error) => {
    // ONE catch handles errors from ANY step above
    console.error("Failed somewhere in the chain:", error)
    // You can return a default value to "recover":
    return { user: null, posts: [] }
  })

// Common mistake: not returning the Promise in a .then()
// This BREAKS the chain — the next .then() won't wait!
fetch('/api/user')
  .then((res) => {
    fetch('/api/posts')  // ❌ Not returned! Chain doesn't wait!
    // return fetch('/api/posts')  ← ✅ Correct
  })
  .then(() => console.log("This runs before /api/posts resolves!"))`,
      },
      {
        type: 'code',
        lang: 'javascript',
        filename: 'promise-combinators.js',
        code: `// Promise.all — run multiple in parallel, wait for ALL
// ⚠️ Fails fast: if ONE rejects, the whole thing rejects
const [user, posts, settings] = await Promise.all([
  fetchUser(1),
  fetchPosts(1),
  fetchSettings(1)
])
// All three fire simultaneously — much faster than sequential!

// Promise.allSettled — like Promise.all but NEVER rejects
// Returns array of { status: 'fulfilled'|'rejected', value|reason }
const results = await Promise.allSettled([
  fetchUser(1),
  fetchUser(99999),   // This will fail
  fetchUser(2)
])
results.forEach((result) => {
  if (result.status === 'fulfilled') {
    console.log("Got:", result.value)
  } else {
    console.log("Failed:", result.reason)
  }
})

// Promise.race — resolves/rejects with FIRST settled
const data = await Promise.race([
  fetchWithTimeout('/api/data', 5000),
  new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout")), 5000))
])

// Promise.any — resolves with FIRST fulfilled (ignores rejections)
// Throws AggregateError only if ALL reject
const fastestServer = await Promise.any([
  fetch('https://server1.com/api'),
  fetch('https://server2.com/api'),
  fetch('https://server3.com/api')
])`,
      },
      {
        type: 'callout',
        variant: 'danger',
        title: 'Always handle rejections',
        content: 'In Node.js, unhandled Promise rejections crash your process since v15. In browsers, they show warnings and may be logged. Use `.catch()` or `try/catch` in async functions — never leave a Promise unhandled.',
      },
      {
        type: 'exercise',
        title: 'Implement Promise.all from scratch',
        task: `Write your own \`myPromiseAll(promises)\` function that behaves like \`Promise.all\`. It should:
- Accept an array of Promises
- Return a Promise that resolves with an array of all results (in order)
- Reject immediately if any Promise rejects

This is a common senior developer interview question.`,
        hint: 'Track a results array and a counter. When count === promises.length, resolve. Use the index to maintain order. Use try/catch or .catch() to handle rejections.',
      },
    ],
  },
]
