import type { Lesson } from './types'

export const typescriptLessons: Lesson[] = [
  {
    id: 'ts-generics',
    slug: 'generics',
    title: 'Generics — Write Once, Work Everywhere',
    description: 'Master TypeScript generics from basics to advanced patterns: constraints, conditional types, inference, and real-world utility type construction.',
    difficulty: 'intermediate',
    readingTime: 14,
    xp: 90,
    prerequisites: ['typescript-basics'],
    tags: ['generics', 'type-safety', 'reusable', 'patterns'],
    keyTakeaways: [
      'Generics let you write type-safe code that works with multiple types without repeating yourself',
      'Constraints (extends) limit what types a generic can accept',
      'Default generic parameters work like default function arguments',
      'The infer keyword extracts types from within other types',
      'Most utility types (Partial, Pick, ReturnType) are just clever generics you can write yourself',
    ],
    nextLesson: 'utility-types',
    sections: [
      {
        type: 'text',
        content: `Generics are the feature that makes TypeScript truly powerful — not just "JavaScript with annotations." They let you write a function, class, or type **once** and have it work correctly with many different types, while the compiler still catches errors. Without generics, you'd be forced to either duplicate code for every type, or use \`any\` and lose all safety.`,
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'The problem generics solve',
        content: `Without generics, you either write \`function identity(x: any): any\` (unsafe — loses type info) or write one function per type (duplication). Generics give you a **type variable** that gets filled in when the function is called.`,
      },
      {
        type: 'code',
        lang: 'typescript',
        filename: 'generics-basics.ts',
        code: `// Without generics: unsafe any
function identity(x: any): any { return x }
const result = identity("hello")
result.toUpperCase() // TypeScript has NO idea this is a string!

// With generics: type-safe
function identity<T>(x: T): T { return x }

// TypeScript INFERS the type — no need to write it explicitly
const str = identity("hello")     // T is inferred as string
str.toUpperCase()                  // ✓ TypeScript knows it's a string

const num = identity(42)          // T is inferred as number
num.toFixed(2)                     // ✓ TypeScript knows it's a number

// You can also pass the type explicitly:
const explicit = identity<string>("hello")

// Multiple type parameters
function pair<A, B>(a: A, b: B): [A, B] {
  return [a, b]
}

const p = pair("age", 28)          // [string, number]
const p2 = pair(true, [1, 2, 3])  // [boolean, number[]]`,
      },
      {
        type: 'code',
        lang: 'typescript',
        filename: 'generic-constraints.ts',
        code: `// Constraints: limit what T can be with 'extends'

// ❌ Without constraint — TypeScript doesn't know T has .length
function getLength<T>(arr: T): number {
  return arr.length  // Error: Property 'length' does not exist on type 'T'
}

// ✅ Constrain T to types that have .length
function getLength<T extends { length: number }>(arr: T): number {
  return arr.length  // ✓ Safe — T must have .length
}

getLength("hello")          // 5 ✓ — string has .length
getLength([1, 2, 3])        // 3 ✓ — array has .length
getLength({ length: 10 })   // 10 ✓ — object has .length
getLength(42)               // ❌ Error: number doesn't have .length

// Practical example: access any key of an object safely
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

const user = { name: "Alice", age: 28, email: "alice@example.com" }

getProperty(user, "name")   // string ✓
getProperty(user, "age")    // number ✓
getProperty(user, "phone")  // ❌ Error: "phone" not in type

// Generic class
class Stack<T> {
  private items: T[] = []

  push(item: T): void { this.items.push(item) }
  pop(): T | undefined { return this.items.pop() }
  peek(): T | undefined { return this.items.at(-1) }
  get size(): number { return this.items.length }
  isEmpty(): boolean { return this.items.length === 0 }
}

const numStack = new Stack<number>()
numStack.push(1)
numStack.push(2)
numStack.pop()  // number | undefined — type-safe!

const strStack = new Stack<string>()
strStack.push("hello")
strStack.push(42)  // ❌ Error: number not assignable to string`,
      },
      {
        type: 'code',
        lang: 'typescript',
        filename: 'generic-defaults.ts',
        code: `// Default generic parameters — like default function arguments

interface ApiResponse<T = unknown, E = string> {
  data?: T
  error?: E
  status: number
  timestamp: Date
}

// Without type argument — uses defaults
const unknownResponse: ApiResponse = { status: 200, timestamp: new Date() }

// With specific types
const userResponse: ApiResponse<User> = {
  data: { id: 1, name: "Alice" },
  status: 200,
  timestamp: new Date()
}

// Generic React component with default
interface ListProps<T = string> {
  items: T[]
  renderItem: (item: T) => React.ReactNode
  keyExtractor?: (item: T) => string
}

function List<T = string>({ items, renderItem }: ListProps<T>) {
  return (
    <ul>
      {items.map((item, i) => (
        <li key={i}>{renderItem(item)}</li>
      ))}
    </ul>
  )
}`,
      },
      {
        type: 'code',
        lang: 'typescript',
        filename: 'infer-keyword.ts',
        code: `// infer — extract a type from within another type
// This is advanced but essential for building utility types

// Extract the return type of a function
type ReturnType<T extends (...args: any) => any> =
  T extends (...args: any) => infer R ? R : never

// TypeScript already has ReturnType built-in — but now you know how it works!
function fetchUser(): Promise<{ id: number; name: string }> {
  return fetch('/api/user').then(r => r.json())
}

type FetchUserReturn = ReturnType<typeof fetchUser>
// = Promise<{ id: number; name: string }>

// Extract the resolved type of a Promise
type Awaited<T> = T extends Promise<infer R> ? R : T

type Resolved = Awaited<Promise<string>>  // string
type NotPromise = Awaited<number>          // number (unchanged)

// Extract parameter types
type Parameters<T extends (...args: any) => any> =
  T extends (...args: infer P) => any ? P : never

function greet(name: string, age: number): void {}
type GreetParams = Parameters<typeof greet>  // [string, number]

// Extract element type from array
type ArrayElement<T extends readonly unknown[]> =
  T extends readonly (infer E)[] ? E : never

type Elem = ArrayElement<string[]>  // string
type Elem2 = ArrayElement<[number, boolean]>  // number | boolean`,
      },
      {
        type: 'text',
        title: 'Generic functions for common patterns',
        content: `Here are the generic utility functions you'll write in almost every real TypeScript project:`,
      },
      {
        type: 'code',
        lang: 'typescript',
        filename: 'generic-utils.ts',
        code: `// 1. Group array by a key
function groupBy<T, K extends keyof T>(arr: T[], key: K): Map<T[K], T[]> {
  const map = new Map<T[K], T[]>()
  for (const item of arr) {
    const k = item[key]
    if (!map.has(k)) map.set(k, [])
    map.get(k)!.push(item)
  }
  return map
}

const users = [
  { name: "Alice", role: "admin" },
  { name: "Bob", role: "user" },
  { name: "Carol", role: "admin" },
]

const byRole = groupBy(users, "role")
// Map { "admin" => [{name:"Alice"}, {name:"Carol"}], "user" => [{name:"Bob"}] }

// 2. Type-safe localStorage
function getStorage<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key)
    return item ? (JSON.parse(item) as T) : fallback
  } catch {
    return fallback
  }
}

function setStorage<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}

const settings = getStorage<{ theme: string; fontSize: number }>(
  "settings",
  { theme: "dark", fontSize: 14 }
)

// 3. Async error boundary — never throws, always returns [data, error]
async function tryCatch<T, E = Error>(
  promise: Promise<T>
): Promise<[T, null] | [null, E]> {
  try {
    const data = await promise
    return [data, null]
  } catch (error) {
    return [null, error as E]
  }
}

const [user, err] = await tryCatch(fetchUser(1))
if (err) {
  console.error("Failed:", err.message)
} else {
  console.log(user.name)  // ✓ TypeScript knows user is not null here
}`,
      },
      {
        type: 'quiz',
        question: 'What does `function pick<T, K extends keyof T>(obj: T, keys: K[]): Pick<T, K>` do?',
        choices: [
          'It removes keys from an object',
          'It creates a new object with only the specified keys, fully type-safe',
          'It checks if keys exist on the object',
          'It merges two objects together',
        ],
        answer: 1,
        hint: 'K extends keyof T ensures keys are valid properties of T. The return type Pick<T, K> keeps only those keys.',
      },
      {
        type: 'exercise',
        title: 'Implement type-safe event emitter',
        task: `Create a generic \`EventEmitter<Events>\` class where \`Events\` is a record of event names to their payload types. The class should have:

- \`on<K extends keyof Events>(event: K, handler: (payload: Events[K]) => void): void\`
- \`emit<K extends keyof Events>(event: K, payload: Events[K]): void\`
- \`off<K extends keyof Events>(event: K, handler: (payload: Events[K]) => void): void\`

Usage:
\`\`\`ts
type AppEvents = {
  login: { userId: string; timestamp: Date }
  logout: { userId: string }
  error: { message: string; code: number }
}

const emitter = new EventEmitter<AppEvents>()
emitter.on("login", ({ userId }) => console.log(userId))
emitter.emit("login", { userId: "123", timestamp: new Date() })
emitter.emit("error", { message: "oops", code: 500 })
\`\`\``,
        hint: 'Use Map<keyof Events, Set<Function>> to store handlers. The key insight is using K extends keyof Events to constrain both the event name and payload type together.',
      },
    ],
  },
  {
    id: 'ts-utility-types',
    slug: 'utility-types',
    title: 'Utility Types — The TypeScript Standard Library',
    description: 'Deep dive into every built-in utility type: Partial, Required, Pick, Omit, Record, Exclude, Extract, NonNullable, ReturnType, and how to build your own.',
    difficulty: 'intermediate',
    readingTime: 16,
    xp: 95,
    prerequisites: ['generics'],
    tags: ['utility-types', 'mapped-types', 'conditional-types', 'advanced'],
    keyTakeaways: [
      'Utility types are just generic types — understanding them teaches you to build your own',
      'Mapped types transform every property in a type using [K in keyof T]',
      'Conditional types (T extends U ? X : Y) work like ternaries for types',
      'Template literal types combine string manipulation with type safety',
      'DeepPartial, DeepReadonly, and Flatten are common custom utility types you\'ll build',
    ],
    prevLesson: 'generics',
    nextLesson: 'conditional-types',
    sections: [
      {
        type: 'text',
        content: `TypeScript ships with a set of globally available utility types. Most developers only use a handful — but knowing all of them, and more importantly, **understanding how they work internally**, is what separates good TypeScript from great TypeScript. Every utility type is built from three primitives: mapped types, conditional types, and the \`infer\` keyword.`,
      },
      {
        type: 'code',
        lang: 'typescript',
        filename: 'object-utilities.ts',
        code: `interface User {
  id: number
  name: string
  email: string
  age: number
  password: string
  createdAt: Date
}

// Partial<T> — makes all properties optional
type UserUpdate = Partial<User>
// { id?: number; name?: string; email?: string; ... }

// Required<T> — makes all properties required (opposite of Partial)
interface Config {
  timeout?: number
  retries?: number
  debug?: boolean
}
type RequiredConfig = Required<Config>
// { timeout: number; retries: number; debug: boolean }

// Pick<T, K> — keep only specified keys
type PublicUser = Pick<User, "id" | "name" | "email">
// { id: number; name: string; email: string }
// Use when: creating API response types that omit sensitive fields

// Omit<T, K> — remove specified keys (opposite of Pick)
type UserWithoutPassword = Omit<User, "password">
// { id: number; name: string; email: string; age: number; createdAt: Date }
// Use when: you want most of the type but need to exclude a few

// Readonly<T> — make all properties readonly
type ImmutableUser = Readonly<User>
const u: ImmutableUser = { id: 1, name: "Alice", email: "", age: 28, password: "", createdAt: new Date() }
u.name = "Bob"  // ❌ Error: Cannot assign to 'name' because it is a read-only property

// Record<K, V> — create object type with specific keys and value type
type RolePermissions = Record<"admin" | "user" | "guest", string[]>
// { admin: string[]; user: string[]; guest: string[] }

const permissions: RolePermissions = {
  admin: ["read", "write", "delete"],
  user: ["read", "write"],
  guest: ["read"],
}

// Record for indexable types
type Cache = Record<string, unknown>
const cache: Cache = {}
cache["user:1"] = { id: 1, name: "Alice" }`,
      },
      {
        type: 'code',
        lang: 'typescript',
        filename: 'set-utilities.ts',
        code: `type A = "a" | "b" | "c" | "d"
type B = "c" | "d" | "e"

// Exclude<T, U> — remove from T those assignable to U
type OnlyInA = Exclude<A, B>     // "a" | "b"
type NoString = Exclude<string | number | boolean, string>  // number | boolean

// Extract<T, U> — keep from T those assignable to U
type InBoth = Extract<A, B>      // "c" | "d"
type OnlyStrings = Extract<string | number | null, string>  // string

// NonNullable<T> — remove null and undefined
type MaybeString = string | null | undefined
type DefiniteString = NonNullable<MaybeString>  // string

// Practical: clean up API response types
type ApiData<T> = T | null | undefined
function unwrap<T>(value: ApiData<T>): NonNullable<T> {
  if (value == null) throw new Error("Value is null/undefined")
  return value as NonNullable<T>
}`,
      },
      {
        type: 'code',
        lang: 'typescript',
        filename: 'function-utilities.ts',
        code: `function fetchUser(id: number, options?: { cache: boolean }): Promise<User> {
  return fetch(\`/users/\${id}\`).then(r => r.json())
}

// ReturnType<T> — extract the return type of a function
type FetchResult = ReturnType<typeof fetchUser>  // Promise<User>

// Parameters<T> — extract function parameters as a tuple
type FetchParams = Parameters<typeof fetchUser>  // [number, {cache: boolean}?]

// ConstructorParameters<T> — for class constructors
class EventEmitter {
  constructor(private name: string, private maxListeners: number = 10) {}
}
type EmitterArgs = ConstructorParameters<typeof EventEmitter>  // [string, number?]

// InstanceType<T> — the type returned by 'new'
type EmitterInstance = InstanceType<typeof EventEmitter>  // EventEmitter

// Awaited<T> — unwrap Promise type (TypeScript 4.5+)
type UserData = Awaited<Promise<User>>     // User
type Nested = Awaited<Promise<Promise<string>>>  // string (deeply unwrapped)

// Real-world combo: get the resolved return type of an async function
type AsyncReturn<T extends (...args: any) => Promise<any>> =
  Awaited<ReturnType<T>>

type UserFromFetch = AsyncReturn<typeof fetchUser>  // User`,
      },
      {
        type: 'text',
        title: 'Building your own utility types',
        content: `The standard library is just the start. Here are the custom utility types that appear in almost every serious TypeScript codebase:`,
      },
      {
        type: 'code',
        lang: 'typescript',
        filename: 'custom-utilities.ts',
        code: `// 1. DeepPartial — makes ALL nested properties optional
type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K]
}

interface Config {
  database: { host: string; port: number; name: string }
  server: { port: number; cors: boolean }
}

// Partial<Config> only makes top-level keys optional
// You'd still need to provide all of database: { host, port, name }
type ConfigUpdate = DeepPartial<Config>
// Now you can do: { database: { host: "localhost" } } — partial nested!

// 2. DeepReadonly — immutable all the way down
type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K]
}

// 3. Nullable<T> — add null/undefined
type Nullable<T> = T | null
type Optional<T> = T | undefined
type Maybe<T> = T | null | undefined

// 4. ValueOf<T> — the union of all values in an object type
type ValueOf<T> = T[keyof T]

const roles = { ADMIN: "admin", USER: "user", GUEST: "guest" } as const
type RoleValue = ValueOf<typeof roles>  // "admin" | "user" | "guest"

// 5. KeysOfType<T, V> — keys of T where the value is type V
type KeysOfType<T, V> = {
  [K in keyof T]: T[K] extends V ? K : never
}[keyof T]

interface Model {
  id: number
  name: string
  email: string
  age: number
  active: boolean
}

type StringKeys = KeysOfType<Model, string>   // "name" | "email"
type NumberKeys = KeysOfType<Model, number>   // "id" | "age"

// 6. RequireAtLeastOne — at least one key must be provided
type RequireAtLeastOne<T, Keys extends keyof T = keyof T> =
  Pick<T, Exclude<keyof T, Keys>> &
  { [K in Keys]-?: Required<Pick<T, K>> & Partial<Pick<T, Exclude<Keys, K>>> }[Keys]

interface SearchFilters {
  name?: string
  email?: string
  age?: number
}

// Must provide at least one filter
type ValidSearch = RequireAtLeastOne<SearchFilters>
const s1: ValidSearch = { name: "Alice" }  // ✓
const s2: ValidSearch = {}                 // ❌ Error`,
      },
      {
        type: 'code',
        lang: 'typescript',
        filename: 'template-literal-types.ts',
        code: `// Template literal types — string manipulation at the type level (TS 4.1+)

type EventName = "click" | "focus" | "blur"
type Handler = \`on\${Capitalize<EventName>}\`
// "onClick" | "onFocus" | "onBlur"

// Build CSS property types
type Side = "top" | "right" | "bottom" | "left"
type MarginProperty = \`margin-\${Side}\`
// "margin-top" | "margin-right" | "margin-bottom" | "margin-left"

// Generate CRUD operation types
type Entity = "user" | "post" | "comment"
type Action = "create" | "read" | "update" | "delete"
type Permission = \`\${Action}:\${Entity}\`
// "create:user" | "read:user" | ... (12 combinations)

// Extract route params from URL strings
type ExtractParams<T extends string> =
  T extends \`\${string}:\${infer Param}/\${infer Rest}\`
    ? Param | ExtractParams<\`/\${Rest}\`>
    : T extends \`\${string}:\${infer Param}\`
    ? Param
    : never

type Params = ExtractParams<"/users/:userId/posts/:postId">
// "userId" | "postId"

// Type-safe router
function navigate<T extends string>(
  path: T,
  params: Record<ExtractParams<T>, string>
): void {
  // Replace :param with actual values
  let url: string = path
  for (const [key, value] of Object.entries(params)) {
    url = url.replace(\`:\${key}\`, value)
  }
  window.location.href = url
}

navigate("/users/:userId/posts/:postId", {
  userId: "123",
  postId: "456",
})

navigate("/users/:userId", { userId: "123", postId: "x" })  // ❌ Error: unknown 'postId'`,
      },
    ],
  },
  {
    id: 'ts-narrowing',
    slug: 'type-narrowing',
    title: 'Type Narrowing — Making TypeScript Smart',
    description: 'Control flow analysis, type guards, discriminated unions, assertion functions, and exhaustiveness checking. Write TypeScript that knows exactly what type it has.',
    difficulty: 'intermediate',
    readingTime: 12,
    xp: 80,
    prerequisites: ['utility-types'],
    tags: ['narrowing', 'type-guards', 'discriminated-unions', 'control-flow'],
    keyTakeaways: [
      'TypeScript narrows types based on control flow — if/else, typeof, instanceof, in',
      'Type predicates (x is Type) let you create custom narrowing functions',
      'Discriminated unions with a literal "kind" or "type" field enable exhaustive matching',
      'Assertion functions (asserts x is Type) narrow for the rest of the scope',
      'The never type is your friend for exhaustiveness checking — a switch with unhandled cases becomes a compile error',
    ],
    prevLesson: 'utility-types',
    sections: [
      {
        type: 'text',
        content: `TypeScript's control flow analysis is one of its most impressive features. As you write \`if\`, \`switch\`, \`typeof\`, and other checks, TypeScript automatically **narrows the type** inside each branch. Master narrowing and you eliminate most of your \`as\` casts and non-null assertions.`,
      },
      {
        type: 'code',
        lang: 'typescript',
        filename: 'basic-narrowing.ts',
        code: `function processInput(input: string | number | null) {
  // TypeScript knows the full union here: string | number | null

  if (input === null) {
    // TypeScript narrows to: null
    return "no input"
  }

  // TypeScript narrows to: string | number (null eliminated above)

  if (typeof input === "string") {
    // TypeScript narrows to: string
    return input.toUpperCase()  // ✓
  }

  // TypeScript narrows to: number (string and null eliminated)
  return input.toFixed(2)  // ✓
}

// instanceof narrowing
function formatDate(value: Date | string): string {
  if (value instanceof Date) {
    return value.toISOString()  // TypeScript knows it's Date
  }
  return new Date(value).toISOString()  // TypeScript knows it's string
}

// 'in' narrowing — check if property exists
interface Cat { meow(): void }
interface Dog { bark(): void }

function makeNoise(animal: Cat | Dog) {
  if ("meow" in animal) {
    animal.meow()  // TypeScript narrows to Cat
  } else {
    animal.bark()  // TypeScript narrows to Dog
  }
}`,
      },
      {
        type: 'code',
        lang: 'typescript',
        filename: 'type-predicates.ts',
        code: `// Type predicates: x is Type — custom narrowing functions

// Without type predicate — TypeScript can't narrow after this call
function isStringBad(x: unknown): boolean {
  return typeof x === "string"
}

function process(x: string | number) {
  if (isStringBad(x)) {
    x.toUpperCase()  // ❌ Error: x is still string | number
  }
}

// ✅ With type predicate — TypeScript narrows after this call
function isString(x: unknown): x is string {
  return typeof x === "string"
}

function process2(x: string | number) {
  if (isString(x)) {
    x.toUpperCase()  // ✓ TypeScript knows x is string!
  }
}

// Practical type guards
function isUser(obj: unknown): obj is User {
  return (
    typeof obj === "object" &&
    obj !== null &&
    "id" in obj &&
    "name" in obj &&
    typeof (obj as User).id === "number" &&
    typeof (obj as User).name === "string"
  )
}

// Parse API response safely
async function fetchUser(id: number): Promise<User> {
  const data: unknown = await fetch(\`/api/users/\${id}\`).then(r => r.json())

  if (!isUser(data)) {
    throw new Error("Invalid user data from API")
  }

  return data  // ✓ TypeScript knows it's User here
}

// Array type guard
function filterUsers(items: unknown[]): User[] {
  return items.filter(isUser)  // filter() with type predicate narrows!
}`,
      },
      {
        type: 'code',
        lang: 'typescript',
        filename: 'discriminated-unions.ts',
        code: `// Discriminated unions — the most powerful TypeScript pattern

// A "discriminant" is a literal type property all variants share
type Shape =
  | { kind: "circle";    radius: number }
  | { kind: "rectangle"; width: number; height: number }
  | { kind: "triangle";  base: number;  height: number }

function getArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2  // TypeScript knows: { kind:"circle", radius:number }

    case "rectangle":
      return shape.width * shape.height   // TypeScript knows: { kind:"rectangle", width, height }

    case "triangle":
      return 0.5 * shape.base * shape.height
  }
}

// EXHAUSTIVENESS CHECKING — the killer feature
function getAreaExhaustive(shape: Shape): number {
  switch (shape.kind) {
    case "circle":    return Math.PI * shape.radius ** 2
    case "rectangle": return shape.width * shape.height
    case "triangle":  return 0.5 * shape.base * shape.height

    default:
      // If you add a new shape and forget to handle it, THIS becomes a compile error
      const _exhaustiveCheck: never = shape
      throw new Error(\`Unhandled shape: \${_exhaustiveCheck}\`)
  }
}

// Real-world: API action/state pattern
type Action =
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; data: User[] }
  | { type: "FETCH_ERROR";   error: string }
  | { type: "RESET" }

type State = {
  loading: boolean
  data: User[] | null
  error: string | null
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null }
    case "FETCH_SUCCESS":
      return { loading: false, data: action.data, error: null }  // action.data is User[]
    case "FETCH_ERROR":
      return { loading: false, data: null, error: action.error }  // action.error is string
    case "RESET":
      return { loading: false, data: null, error: null }
  }
}`,
      },
    ],
  },
]
