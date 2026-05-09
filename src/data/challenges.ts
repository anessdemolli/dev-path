export type ChallengeDifficulty = 'easy' | 'medium' | 'hard'
export type ChallengeCategory = 'strings' | 'arrays' | 'logic' | 'math' | 'objects' | 'async'

export interface Challenge {
  id: string
  title: string
  difficulty: ChallengeDifficulty
  category: ChallengeCategory
  xpReward: number
  description: string
  examples: { input: string; output: string }[]
  hints: string[]
  starterCode: Record<'python' | 'javascript' | 'typescript', string>
  solution: Record<'python' | 'javascript', string>
  tags: string[]
}

export const challenges: Challenge[] = [
  {
    id: 'reverse-string',
    title: 'Reverse a String',
    difficulty: 'easy',
    category: 'strings',
    xpReward: 20,
    description: 'Write a function that reverses a string without using built-in reverse methods.',
    examples: [
      { input: '"hello"', output: '"olleh"' },
      { input: '"DevRoadmap"', output: '"pamdaoRveD"' },
    ],
    hints: ['Think about iterating from the end', 'You can use a loop and build a new string', 'In Python: slicing is cheating here — try the loop approach'],
    starterCode: {
      python: `def reverse_string(s: str) -> str:
    # Write your solution here
    pass

# Tests
print(reverse_string("hello"))      # "olleh"
print(reverse_string("DevRoadmap")) # "pamdaoRveD"`,
      javascript: `function reverseString(s) {
  // Write your solution here
}

// Tests
console.log(reverseString("hello"));      // "olleh"
console.log(reverseString("DevRoadmap")); // "pamdaoRveD"`,
      typescript: `function reverseString(s: string): string {
  // Write your solution here
  return ""
}

console.log(reverseString("hello"))`,
    },
    solution: {
      python: `def reverse_string(s: str) -> str:
    result = ""
    for char in s:
        result = char + result
    return result`,
      javascript: `function reverseString(s) {
  let result = "";
  for (let i = s.length - 1; i >= 0; i--) {
    result += s[i];
  }
  return result;
}`,
    },
    tags: ['strings', 'loops', 'beginner'],
  },
  {
    id: 'fizzbuzz',
    title: 'FizzBuzz',
    difficulty: 'easy',
    category: 'logic',
    xpReward: 20,
    description: 'Print numbers 1–100. For multiples of 3 print "Fizz", for multiples of 5 print "Buzz", for multiples of both print "FizzBuzz".',
    examples: [
      { input: 'n = 15', output: '"FizzBuzz"' },
      { input: 'n = 9', output: '"Fizz"' },
      { input: 'n = 10', output: '"Buzz"' },
      { input: 'n = 7', output: '"7"' },
    ],
    hints: ['Use the modulo operator %', 'Check for FizzBuzz BEFORE Fizz or Buzz', 'Return the number as a string if no match'],
    starterCode: {
      python: `def fizzbuzz(n: int) -> str:
    # Return "Fizz", "Buzz", "FizzBuzz", or str(n)
    pass

for i in range(1, 21):
    print(fizzbuzz(i))`,
      javascript: `function fizzbuzz(n) {
  // Return "Fizz", "Buzz", "FizzBuzz", or String(n)
}

for (let i = 1; i <= 20; i++) {
  console.log(fizzbuzz(i));
}`,
      typescript: `function fizzbuzz(n: number): string {
  // Your solution
  return ""
}`,
    },
    solution: {
      python: `def fizzbuzz(n: int) -> str:
    if n % 15 == 0: return "FizzBuzz"
    if n % 3 == 0: return "Fizz"
    if n % 5 == 0: return "Buzz"
    return str(n)`,
      javascript: `function fizzbuzz(n) {
  if (n % 15 === 0) return "FizzBuzz";
  if (n % 3 === 0) return "Fizz";
  if (n % 5 === 0) return "Buzz";
  return String(n);
}`,
    },
    tags: ['conditionals', 'modulo', 'classic'],
  },
  {
    id: 'palindrome',
    title: 'Palindrome Check',
    difficulty: 'easy',
    category: 'strings',
    xpReward: 25,
    description: 'Return true if a string is a palindrome (reads the same forwards and backwards), ignoring spaces, punctuation, and case.',
    examples: [
      { input: '"racecar"', output: 'true' },
      { input: '"A man a plan a canal Panama"', output: 'true' },
      { input: '"hello"', output: 'false' },
    ],
    hints: ['Clean the string first: lowercase and remove non-alphanumeric chars', 'Then compare to its reverse', 'Regex: re.sub(r"[^a-z0-9]", "", s.lower())'],
    starterCode: {
      python: `def is_palindrome(s: str) -> bool:
    pass

print(is_palindrome("racecar"))                       # True
print(is_palindrome("A man a plan a canal Panama"))   # True
print(is_palindrome("hello"))                         # False`,
      javascript: `function isPalindrome(s) {
  // your solution
}

console.log(isPalindrome("racecar"));                      // true
console.log(isPalindrome("A man a plan a canal Panama"));  // true`,
      typescript: `function isPalindrome(s: string): boolean {
  return false
}`,
    },
    solution: {
      python: `import re
def is_palindrome(s: str) -> bool:
    clean = re.sub(r'[^a-z0-9]', '', s.lower())
    return clean == clean[::-1]`,
      javascript: `function isPalindrome(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  return clean === clean.split("").reverse().join("");
}`,
    },
    tags: ['strings', 'regex', 'two-pointers'],
  },
  {
    id: 'two-sum',
    title: 'Two Sum',
    difficulty: 'easy',
    category: 'arrays',
    xpReward: 30,
    description: 'Given an array of integers and a target, return the indices of the two numbers that add up to the target. Each input has exactly one solution.',
    examples: [
      { input: 'nums=[2,7,11,15], target=9', output: '[0, 1]' },
      { input: 'nums=[3,2,4], target=6', output: '[1, 2]' },
    ],
    hints: ['Brute force works but is O(n²)', 'Use a hash map to store seen values — O(n)', 'For each number, check if (target - num) is in the map'],
    starterCode: {
      python: `def two_sum(nums: list[int], target: int) -> list[int]:
    pass

print(two_sum([2, 7, 11, 15], 9))  # [0, 1]
print(two_sum([3, 2, 4], 6))       # [1, 2]`,
      javascript: `function twoSum(nums, target) {
  // your solution
}

console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]`,
      typescript: `function twoSum(nums: number[], target: number): number[] {
  return []
}`,
    },
    solution: {
      python: `def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        diff = target - n
        if diff in seen:
            return [seen[diff], i]
        seen[n] = i`,
      javascript: `function twoSum(nums, target) {
  const seen = {};
  for (let i = 0; i < nums.length; i++) {
    const diff = target - nums[i];
    if (diff in seen) return [seen[diff], i];
    seen[nums[i]] = i;
  }
}`,
    },
    tags: ['hashmap', 'arrays', 'leetcode-classic'],
  },
  {
    id: 'flatten-array',
    title: 'Flatten Nested Array',
    difficulty: 'medium',
    category: 'arrays',
    xpReward: 50,
    description: 'Write a function that flattens a deeply nested array into a single-level array, without using built-in flat() methods.',
    examples: [
      { input: '[1, [2, [3, [4]]]]', output: '[1, 2, 3, 4]' },
      { input: '[1, [2, 3], [4, [5, 6]]]', output: '[1, 2, 3, 4, 5, 6]' },
    ],
    hints: ['Think recursively: if an item is an array, flatten it', 'Base case: if not an array, just include the item', 'You can also use an iterative stack approach'],
    starterCode: {
      python: `def flatten(arr):
    pass

print(flatten([1, [2, [3, [4]]]]))          # [1, 2, 3, 4]
print(flatten([1, [2, 3], [4, [5, 6]]]))    # [1, 2, 3, 4, 5, 6]`,
      javascript: `function flatten(arr) {
  // no using .flat()!
}

console.log(flatten([1, [2, [3, [4]]]]));`,
      typescript: `function flatten(arr: unknown[]): unknown[] {
  return []
}`,
    },
    solution: {
      python: `def flatten(arr):
    result = []
    for item in arr:
        if isinstance(item, list):
            result.extend(flatten(item))
        else:
            result.append(item)
    return result`,
      javascript: `function flatten(arr) {
  return arr.reduce((acc, item) =>
    Array.isArray(item) ? acc.concat(flatten(item)) : [...acc, item], []);
}`,
    },
    tags: ['recursion', 'arrays', 'reduce'],
  },
  {
    id: 'debounce',
    title: 'Implement Debounce',
    difficulty: 'medium',
    category: 'async',
    xpReward: 60,
    description: 'Implement a debounce function that delays invoking a function until after N milliseconds have passed since its last call. Used in search inputs everywhere.',
    examples: [
      { input: 'debounce(fn, 300) called 5x in 200ms', output: 'fn called once after 300ms of silence' },
    ],
    hints: ['Use setTimeout and clearTimeout', 'Store the timer ID between calls', 'Each new call resets the timer'],
    starterCode: {
      python: `# Python version using threading
import threading

def debounce(fn, wait_ms):
    timer = None
    def debounced(*args):
        nonlocal timer
        # your solution
    return debounced`,
      javascript: `function debounce(fn, wait) {
  // your solution
}

// Test it:
const log = debounce((msg) => console.log(msg), 300);
log("a"); log("b"); log("c"); // Should only print "c"`,
      typescript: `function debounce<T extends (...args: unknown[]) => void>(fn: T, wait: number): T {
  let timer: ReturnType<typeof setTimeout> | null = null
  return ((...args: Parameters<T>) => {
    // your solution
  }) as T
}`,
    },
    solution: {
      python: `def debounce(fn, wait_ms):
    import threading
    timer = [None]
    def debounced(*args):
        if timer[0]: timer[0].cancel()
        timer[0] = threading.Timer(wait_ms / 1000, fn, args)
        timer[0].start()
    return debounced`,
      javascript: `function debounce(fn, wait) {
  let timer = null;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}`,
    },
    tags: ['closures', 'timers', 'real-world'],
  },
  {
    id: 'lru-cache',
    title: 'LRU Cache',
    difficulty: 'hard',
    category: 'objects',
    xpReward: 100,
    description: 'Implement an LRU (Least Recently Used) cache with get and set operations, both in O(1) time. This is the most common hard interview question.',
    examples: [
      { input: 'capacity=2, set(1,1), set(2,2), get(1)', output: '1' },
      { input: 'set(3,3) → evicts key 2, get(2)', output: '-1 (not found)' },
    ],
    hints: ['Use a doubly linked list + a hash map', 'The map gives O(1) access, the list tracks order', 'Most recently used goes to the head, evict from the tail'],
    starterCode: {
      python: `class LRUCache:
    def __init__(self, capacity: int):
        pass

    def get(self, key: int) -> int:
        pass

    def set(self, key: int, value: int) -> None:
        pass

cache = LRUCache(2)
cache.set(1, 1)
cache.set(2, 2)
print(cache.get(1))   # 1
cache.set(3, 3)       # evicts key 2
print(cache.get(2))   # -1`,
      javascript: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    // your setup
  }
  get(key) { }
  set(key, value) { }
}`,
      typescript: `class LRUCache {
  constructor(private capacity: number) {}
  get(key: number): number { return -1 }
  set(key: number, value: number): void {}
}`,
    },
    solution: {
      python: `from collections import OrderedDict
class LRUCache:
    def __init__(self, capacity):
        self.cap = capacity
        self.cache = OrderedDict()
    def get(self, key):
        if key not in self.cache: return -1
        self.cache.move_to_end(key)
        return self.cache[key]
    def set(self, key, value):
        if key in self.cache: self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.cap:
            self.cache.popitem(last=False)`,
      javascript: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }
  get(key) {
    if (!this.cache.has(key)) return -1;
    const val = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, val);
    return val;
  }
  set(key, value) {
    if (this.cache.has(key)) this.cache.delete(key);
    else if (this.cache.size >= this.capacity) {
      this.cache.delete(this.cache.keys().next().value);
    }
    this.cache.set(key, value);
  }
}`,
    },
    tags: ['data-structures', 'hashmap', 'linked-list', 'interview'],
  },
  {
    id: 'async-queue',
    title: 'Async Task Queue',
    difficulty: 'hard',
    category: 'async',
    xpReward: 120,
    description: 'Build an async task queue that processes tasks with a concurrency limit. For example, run at most 3 tasks simultaneously from a pool of 20.',
    examples: [
      { input: '20 tasks, concurrency=3', output: 'max 3 running at once, all complete in order' },
    ],
    hints: ['Track how many tasks are currently running', 'When a task finishes, pull the next one from the queue', 'Use Promises and recursion'],
    starterCode: {
      python: `import asyncio

async def run_with_limit(tasks, limit):
    # Run async tasks with at most "limit" concurrent
    pass

# Test:
async def fake_task(n):
    await asyncio.sleep(0.1)
    return n

tasks = [fake_task(i) for i in range(10)]
results = asyncio.run(run_with_limit(tasks, 3))`,
      javascript: `async function runWithLimit(tasks, limit) {
  // tasks: array of functions that return Promises
  // limit: max concurrent
}

// Test:
const tasks = Array.from({length: 10}, (_, i) =>
  () => new Promise(r => setTimeout(() => r(i), 100)));
runWithLimit(tasks, 3).then(console.log);`,
      typescript: `async function runWithLimit<T>(
  tasks: (() => Promise<T>)[],
  limit: number
): Promise<T[]> {
  return []
}`,
    },
    solution: {
      python: `async def run_with_limit(tasks, limit):
    sem = asyncio.Semaphore(limit)
    async def run(t):
        async with sem:
            return await t
    return await asyncio.gather(*[run(t) for t in tasks])`,
      javascript: `async function runWithLimit(tasks, limit) {
  const results = [];
  const executing = new Set();
  for (const task of tasks) {
    const p = Promise.resolve().then(task).then(r => {
      executing.delete(p); return r;
    });
    executing.add(p);
    results.push(p);
    if (executing.size >= limit) await Promise.race(executing);
  }
  return Promise.all(results);
}`,
    },
    tags: ['async', 'concurrency', 'promises', 'advanced'],
  },
]

export const getChallengesByDifficulty = (d: ChallengeDifficulty) =>
  challenges.filter((c) => c.difficulty === d)

export const dailyChallenges = {
  easy: challenges.filter((c) => c.difficulty === 'easy')[0],
  medium: challenges.filter((c) => c.difficulty === 'medium')[0],
  hard: challenges.filter((c) => c.difficulty === 'hard')[0],
}
