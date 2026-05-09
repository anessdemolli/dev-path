import type { Lesson } from './types'

export const rustLessons: Lesson[] = [
  {
    id: 'rust-ownership',
    slug: 'ownership-and-borrowing',
    title: 'Ownership & Borrowing: Rust\'s Memory Model',
    description: 'Understand the ownership system that makes Rust memory-safe without a garbage collector. Learn ownership, borrowing, lifetimes, and when the borrow checker says no.',
    difficulty: 'advanced',
    readingTime: 26,
    xp: 300,
    prerequisites: ['basic Rust syntax', 'variables', 'functions'],
    tags: ['rust', 'ownership', 'borrowing', 'lifetimes', 'memory-safety'],
    keyTakeaways: [
      'Every value has exactly one owner — when the owner goes out of scope, the value is dropped',
      'Borrowing rules: unlimited immutable references OR exactly one mutable reference — never both',
      'Lifetimes annotate how long references are valid — the compiler infers most, you annotate the rest',
      'Clone vs Copy: Copy types are duplicated on assignment; Clone types require explicit .clone()',
      'The borrow checker prevents use-after-free, dangling pointers, and data races at compile time',
    ],
    sections: [
      {
        type: 'text',
        title: 'The Ownership Rules',
        content: 'Rust\'s memory safety guarantee comes from three ownership rules enforced at compile time:\n\n1. **Each value in Rust has an owner**\n2. **There can only be one owner at a time**\n3. **When the owner goes out of scope, the value is dropped**\n\nNo garbage collector. No manual `free()`. Memory is freed deterministically when the owner goes out of scope — the compiler inserts the deallocation code for you.',
      },
      {
        type: 'code',
        title: 'Move Semantics',
        lang: 'rust',
        filename: 'ownership.rs',
        code: `fn main() {
    // Stack-allocated values (Copy types): assignment copies the value
    let x = 5;
    let y = x;  // x is copied — both x and y are valid
    println!("{} {}", x, y); // works fine

    // Heap-allocated values (non-Copy): assignment moves ownership
    let s1 = String::from("hello");
    let s2 = s1; // s1's ownership MOVES to s2
    // println!("{}", s1); // ERROR: s1 was moved, no longer valid

    println!("{}", s2); // works

    // To keep s1 valid, clone the heap data
    let s3 = String::from("world");
    let s4 = s3.clone(); // deep copy — both are valid
    println!("{} {}", s3, s4); // works

    // Function calls also move ownership
    let s = String::from("hello");
    takes_ownership(s);
    // println!("{}", s); // ERROR: s was moved into the function

    // Return values transfer ownership back
    let s5 = gives_ownership();
    println!("{}", s5); // works
}

fn takes_ownership(s: String) {
    println!("{}", s);
} // s goes out of scope and is dropped here

fn gives_ownership() -> String {
    let s = String::from("from function");
    s // ownership moves to caller
}

// Copy types: primitives and types marked #[derive(Copy)]
// i32, f64, bool, char, tuples of Copy types, arrays of Copy types
// Non-Copy: String, Vec<T>, Box<T>, most heap-allocated types`,
      },
      {
        type: 'text',
        title: 'Borrowing with References',
        content: 'Moving values every time you call a function would be tedious. **Borrowing** lets you pass references to values without transferring ownership. The value stays with the original owner; the function just borrows it.\n\nReferences have the `&` prefix. Dereferencing uses `*` (often automatic in Rust). References are always valid — the borrow checker ensures the referenced data outlives the reference.',
      },
      {
        type: 'code',
        title: 'References and the Borrowing Rules',
        lang: 'rust',
        filename: 'borrowing.rs',
        code: `fn main() {
    let s = String::from("hello");

    // Immutable borrow — s is not moved
    let len = calculate_length(&s); // pass reference
    println!("{} has {} chars", s, len); // s still valid!

    // Multiple immutable borrows at once — fine!
    let s2 = String::from("world");
    let r1 = &s2;
    let r2 = &s2;
    println!("{} and {}", r1, r2); // both valid

    // Mutable borrow
    let mut s3 = String::from("hello");
    let r3 = &mut s3;
    r3.push_str(", world");
    println!("{}", r3); // "hello, world"

    // THE BORROW RULES:
    // Rule 1: You can have EITHER:
    //   - Any number of immutable references (&T)
    //   - OR exactly ONE mutable reference (&mut T)
    //   - But NOT both at the same time

    let mut s4 = String::from("hello");
    let r4 = &s4;     // immutable borrow
    let r5 = &s4;     // another immutable borrow — OK
    // let r6 = &mut s4; // ERROR: can't borrow as mutable while immutably borrowed
    println!("{} {}", r4, r5);
    // r4 and r5 are no longer used after this point
    let r6 = &mut s4; // NOW it's OK — r4 and r5 are no longer in use
    r6.push_str("!");

    // Rule 2: References must always be valid (no dangling references)
    // This won't compile:
    // let dangling = create_dangling(); // function returns &String where String is dropped
}

fn calculate_length(s: &String) -> usize {
    s.len()
} // s (the reference) goes out of scope, but the data it refers to is NOT dropped`,
      },
      {
        type: 'code',
        title: 'Slice References',
        lang: 'rust',
        filename: 'slices.rs',
        code: `fn main() {
    let s = String::from("hello world");

    // String slice — reference to a part of a String
    let hello = &s[0..5];  // "hello"
    let world = &s[6..11]; // "world"
    let all   = &s[..];    // entire string

    println!("{} {}", hello, world);

    // The power of slices: they refer to the original data
    let first = first_word(&s);
    println!("first word: {}", first);

    // String literals ARE slices
    let literal: &str = "hello, world"; // &str — a slice into program memory
    // That's why &str is more flexible than &String

    // Array slices
    let a = [1, 2, 3, 4, 5];
    let slice: &[i32] = &a[1..3]; // [2, 3]
    println!("{:?}", slice);

    // The slice borrow rule in action:
    let mut s2 = String::from("hello world");
    let word = first_word(&s2); // immutable borrow
    // s2.clear();               // ERROR: can't mutably borrow while immutably borrowed
    println!("first word: {}", word);
    // word no longer used — mutable borrow now OK
    s2.clear(); // works now
}

// Accept &str instead of &String — works for both String and &str
fn first_word(s: &str) -> &str {
    let bytes = s.as_bytes();
    for (i, &item) in bytes.iter().enumerate() {
        if item == b' ' {
            return &s[0..i];
        }
    }
    &s[..]
}`,
      },
      {
        type: 'text',
        title: 'Lifetimes: Annotating Reference Validity',
        content: 'Lifetimes are Rust\'s way of ensuring references don\'t outlive the data they point to. In most cases, the compiler infers lifetimes automatically (lifetime elision). But when there\'s ambiguity — especially in function signatures with multiple references — you need to annotate explicitly.\n\nLifetime annotations don\'t change how long references live. They describe relationships between the lifetimes of multiple references so the borrow checker can validate them.',
      },
      {
        type: 'code',
        title: 'Lifetime Annotations',
        lang: 'rust',
        filename: 'lifetimes.rs',
        code: `// Without lifetime annotations, this won't compile
// The compiler can't know if the returned reference is from x or y
fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() { x } else { y }
}
// 'a means: "the returned reference lives at least as long as
// the shorter of x and y's lifetimes"

fn main() {
    let s1 = String::from("long string");
    let result;
    {
        let s2 = String::from("xyz");
        result = longest(s1.as_str(), s2.as_str());
        println!("{}", result); // OK — result used within s2's scope
    }
    // println!("{}", result); // ERROR if here — s2 dropped, result might point to s2
}

// Lifetime annotations in structs
struct Important<'a> {
    excerpt: &'a str, // struct can't outlive the reference it holds
}

impl<'a> Important<'a> {
    fn level(&self) -> i32 {
        3
    }

    // The 'a means: returned reference lives as long as self's excerpt
    fn announce(&self, announcement: &str) -> &str {
        println!("Attention: {}", announcement);
        self.excerpt
    }
}

// Static lifetime — lives for the entire program
let s: &'static str = "I live forever"; // string literals are 'static

// Generic function with lifetime AND type bounds
fn longest_with_announcement<'a, T>(
    x: &'a str,
    y: &'a str,
    ann: T,
) -> &'a str
where
    T: std::fmt::Display,
{
    println!("Announcement: {}", ann);
    if x.len() > y.len() { x } else { y }
}`,
      },
      {
        type: 'code',
        title: 'Smart Pointers: Box, Rc, RefCell',
        lang: 'rust',
        filename: 'smart-pointers.rs',
        code: `use std::rc::Rc;
use std::cell::RefCell;

fn main() {
    // Box<T>: heap allocation, single owner
    let b = Box::new(5);
    println!("b = {}", b); // auto-dereferenced

    // Use case: recursive types need Box to have known size
    // enum List {
    //     Cons(i32, List), // ERROR: infinite size
    //     Cons(i32, Box<List>), // OK: Box has known size (pointer)
    // }

    // Rc<T>: reference counted, multiple owners (single-threaded)
    let a = Rc::new(String::from("shared"));
    let b = Rc::clone(&a); // increment reference count
    let c = Rc::clone(&a);
    println!("count: {}", Rc::strong_count(&a)); // 3
    drop(c); // decrement count
    println!("count: {}", Rc::strong_count(&a)); // 2
    // Dropped when count reaches 0

    // RefCell<T>: interior mutability — bypass borrow checker at runtime
    // Use when you know rules are correct but compiler can't verify
    let data = RefCell::new(vec![1, 2, 3]);

    {
        let mut v = data.borrow_mut(); // runtime borrow check
        v.push(4);
    } // mutable borrow released here

    println!("{:?}", data.borrow()); // [1, 2, 3, 4]

    // Rc<RefCell<T>>: shared mutable state (single-threaded)
    let shared = Rc::new(RefCell::new(0));
    let a = Rc::clone(&shared);
    let b = Rc::clone(&shared);

    *a.borrow_mut() += 1;
    *b.borrow_mut() += 1;
    println!("shared value: {}", shared.borrow()); // 2

    // For multi-threading: Arc<Mutex<T>> or Arc<RwLock<T>>
    use std::sync::{Arc, Mutex};
    let counter = Arc::new(Mutex::new(0));
    let c1 = Arc::clone(&counter);
    std::thread::spawn(move || {
        *c1.lock().unwrap() += 1;
    }).join().unwrap();
    println!("counter: {}", *counter.lock().unwrap()); // 1
}`,
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Choosing the Right Pointer Type',
        content: `**Box<T>** — Single owner, heap allocation. Use for large values, recursive types, or trait objects (Box<dyn Trait>).\n\n**Rc<T>** — Multiple owners, single-threaded. Use when you need shared ownership and can't determine the owner at compile time. No mutation.\n\n**Arc<T>** — Like Rc but atomic (thread-safe). Use across threads. More expensive than Rc.\n\n**RefCell<T>** — Interior mutability, single-threaded. Runtime borrow checking. Use sparingly — panics instead of compile errors.\n\n**Mutex<T> / RwLock<T>** — Thread-safe interior mutability. Use with Arc for shared mutable state across threads.`,
      },
      {
        type: 'quiz',
        question: 'Why does this code fail to compile?\n```rust\nlet mut s = String::from("hello");\nlet r1 = &s;\nlet r2 = &mut s;\nprintln!("{}", r1);\n```',
        choices: [
          'You can\'t have both mut and non-mut variables in the same scope',
          'You can\'t create a mutable reference while an immutable reference is still in scope — this violates the borrowing rules',
          'String doesn\'t support mutable references',
          'The println! macro doesn\'t work with borrowed values',
        ],
        answer: 1,
        hint: 'Rust allows multiple immutable references OR one mutable reference — never both at the same time.',
      },
      {
        type: 'exercise',
        title: 'Implement a Thread-Safe Cache',
        task: `Build a generic thread-safe LRU cache:
1. Use Arc<Mutex<HashMap<K, V>>> for the inner storage
2. Implement get(key) -> Option<V> (clone the value out)
3. Implement insert(key, value) that evicts the least-recently-used entry when at capacity
4. Implement len() and capacity()
5. The cache should be Send + Sync (work across threads)
6. Write a test that spawns 10 threads, each inserting and reading from the same cache
7. Bonus: track access order using a VecDeque to implement true LRU eviction`,
        hint: 'Wrap the whole thing in Arc<Mutex<CacheInner>>. The Mutex gives you exclusive access when needed. For LRU tracking, maintain a VecDeque of keys in access order — move to front on access, pop from back when evicting.',
      },
    ],
  },
  {
    id: 'rust-traits',
    slug: 'traits-and-generics',
    title: 'Traits, Generics & Zero-Cost Abstractions',
    description: 'Rust\'s trait system enables polymorphism without runtime overhead. Master trait definitions, generic bounds, trait objects, and derive macros.',
    difficulty: 'advanced',
    readingTime: 22,
    xp: 275,
    prerequisites: ['ownership-and-borrowing'],
    tags: ['rust', 'traits', 'generics', 'polymorphism', 'monomorphization'],
    keyTakeaways: [
      'Traits define shared behavior — like interfaces but more powerful',
      'Generics with trait bounds: compile-time monomorphization for zero overhead',
      'impl Trait vs Box<dyn Trait>: static dispatch vs dynamic dispatch',
      'Blanket implementations: implement a trait for all types satisfying a bound',
      'Derive macros generate common trait implementations automatically',
    ],
    sections: [
      {
        type: 'text',
        title: 'Traits: Defining Shared Behavior',
        content: 'Traits in Rust define a set of methods that types must implement. They\'re similar to interfaces in Go or TypeScript, but with superpowers: default method implementations, associated types, trait bounds in generics, and operator overloading.\n\nTraits enable **zero-cost abstractions** — you write generic code that works for any type satisfying a trait, and the compiler generates specific, optimized code for each concrete type (monomorphization).',
      },
      {
        type: 'code',
        title: 'Defining and Implementing Traits',
        lang: 'rust',
        filename: 'traits.rs',
        code: `use std::fmt;

// Define a trait with required and default methods
trait Summary {
    // Required — must be implemented
    fn summarize_author(&self) -> String;

    // Default implementation — can be overridden
    fn summarize(&self) -> String {
        format!("(Read more from {}...)", self.summarize_author())
    }
}

struct NewsArticle {
    headline: String,
    author: String,
    content: String,
}

impl Summary for NewsArticle {
    fn summarize_author(&self) -> String {
        self.author.clone()
    }

    // Override default
    fn summarize(&self) -> String {
        format!("{}, by {} — {}", self.headline, self.author, &self.content[..20])
    }
}

struct Tweet {
    username: String,
    content: String,
}

impl Summary for Tweet {
    fn summarize_author(&self) -> String {
        format!("@{}", self.username)
    }
    // Uses default summarize() implementation
}

// Implement standard traits
#[derive(Debug, Clone, PartialEq)]
struct Point {
    x: f64,
    y: f64,
}

// Operator overloading via traits
impl std::ops::Add for Point {
    type Output = Point;
    fn add(self, other: Point) -> Point {
        Point { x: self.x + other.x, y: self.y + other.y }
    }
}

impl fmt::Display for Point {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "({}, {})", self.x, self.y)
    }
}

fn main() {
    let tweet = Tweet { username: "horse_ebooks".into(), content: "of course".into() };
    println!("{}", tweet.summarize()); // "(Read more from @horse_ebooks...)"

    let p1 = Point { x: 1.0, y: 2.0 };
    let p2 = Point { x: 3.0, y: 4.0 };
    println!("{}", p1 + p2); // "(4, 6)"
    println!("{:?}", Point { x: 0.0, y: 0.0 }); // Debug derive
}`,
      },
      {
        type: 'code',
        title: 'Generic Functions with Trait Bounds',
        lang: 'rust',
        filename: 'generics.rs',
        code: `use std::fmt::Display;

// Generic function: T must implement Summary
fn notify(item: &impl Summary) {
    println!("Breaking news! {}", item.summarize());
}

// Equivalent longer form (trait bound syntax)
fn notify2<T: Summary>(item: &T) {
    println!("Breaking news! {}", item.summarize());
}

// Multiple bounds with + syntax
fn notify_and_display<T: Summary + Display>(item: &T) {
    println!("{}", item);
    println!("{}", item.summarize());
}

// where clause for complex bounds
fn complex<T, U>(t: &T, u: &U) -> String
where
    T: Display + Clone,
    U: Display + Summary,
{
    format!("{} {}", t, u.summarize())
}

// Generic structs
struct Pair<T> {
    first: T,
    second: T,
}

impl<T: Display + PartialOrd> Pair<T> {
    fn cmp_display(&self) {
        if self.first >= self.second {
            println!("First is larger: {}", self.first);
        } else {
            println!("Second is larger: {}", self.second);
        }
    }
}

// Return impl Trait — opaque return type
fn make_summarizable() -> impl Summary {
    Tweet { username: "rustlang".into(), content: "Exciting!".into() }
    // Caller gets SOMETHING that implements Summary — doesn't know the concrete type
    // Useful for hiding implementation details
}

// Generic with lifetime
fn longest_display<'a, T>(x: &'a str, y: &'a str, ann: T) -> &'a str
where T: Display
{
    println!("{}", ann);
    if x.len() > y.len() { x } else { y }
}`,
      },
      {
        type: 'code',
        title: 'Static vs Dynamic Dispatch',
        lang: 'rust',
        filename: 'dispatch.rs',
        code: `trait Animal {
    fn sound(&self) -> &str;
    fn name(&self) -> &str;
}

struct Dog;
struct Cat;

impl Animal for Dog {
    fn sound(&self) -> &str { "woof" }
    fn name(&self) -> &str { "dog" }
}

impl Animal for Cat {
    fn sound(&self) -> &str { "meow" }
    fn name(&self) -> &str { "cat" }
}

// STATIC DISPATCH — monomorphization
// Compiler generates separate function for each type
// Zero runtime overhead, but larger binary
fn print_sound_static<T: Animal>(animal: &T) {
    println!("{} says {}", animal.name(), animal.sound());
}

// DYNAMIC DISPATCH — trait objects (Box<dyn Trait>)
// Single function handles any type — runtime vtable lookup
// Small overhead (~5-10ns), but enables heterogeneous collections
fn print_sound_dynamic(animal: &dyn Animal) {
    println!("{} says {}", animal.name(), animal.sound());
}

fn main() {
    // Static dispatch — types resolved at compile time
    print_sound_static(&Dog);
    print_sound_static(&Cat);

    // Dynamic dispatch — types resolved at runtime
    let animals: Vec<Box<dyn Animal>> = vec![
        Box::new(Dog),
        Box::new(Cat),
        Box::new(Dog),
    ];

    for animal in &animals {
        print_sound_dynamic(animal.as_ref());
    }

    // Rule of thumb:
    // Use static dispatch (generics) for performance-critical code
    // Use dynamic dispatch (dyn Trait) for:
    //   - Collections of mixed types
    //   - Return type hiding (plugin systems)
    //   - Reducing binary size when you have many types
}`,
      },
      {
        type: 'code',
        title: 'Associated Types and Blanket Implementations',
        lang: 'rust',
        filename: 'associated-types.rs',
        code: `// Associated types: cleaner than generic parameters for traits
trait Iterator {
    type Item; // associated type — defined once per implementation

    fn next(&mut self) -> Option<Self::Item>;
}

// vs generic version (allows multiple impls per type — usually wrong):
// trait GenIterator<T> { fn next(&mut self) -> Option<T>; }

struct Counter {
    count: u32,
    max: u32,
}

impl Iterator for Counter {
    type Item = u32;

    fn next(&mut self) -> Option<u32> {
        if self.count < self.max {
            self.count += 1;
            Some(self.count)
        } else {
            None
        }
    }
}

// Blanket implementation: implement a trait for ALL types satisfying a bound
// This is how ToString is implemented for any type that implements Display:
impl<T: Display> ToString for T {
    fn to_string(&self) -> String {
        format!("{}", self)
    }
}

// Now ANY type implementing Display automatically gets .to_string()!

// Newtype pattern: wrap a type to add behavior
struct Meters(f64);
struct Kilograms(f64);

impl fmt::Display for Meters {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{} m", self.0)
    }
}

// Can't accidentally add meters + kilograms — type system prevents it
// let total = Meters(5.0) + Kilograms(3.0); // ERROR: different types`,
      },
      {
        type: 'code',
        title: 'Derive Macros and Custom Derives',
        lang: 'rust',
        filename: 'derives.rs',
        code: `// Common derivable traits
#[derive(
    Debug,      // {:?} formatting
    Clone,      // .clone() method
    PartialEq,  // == and != operators
    Eq,         // Total equality (requires PartialEq)
    PartialOrd, // <, >, <=, >= (partial — NaN != NaN for floats)
    Ord,        // Total ordering — enables .sort()
    Hash,       // Use as HashMap key
    Default,    // ::default() constructor
)]
struct Config {
    max_connections: u32,
    timeout_secs: u64,
    debug_mode: bool,
}

// Default values
impl Default for Config {
    fn default() -> Self {
        Config {
            max_connections: 100,
            timeout_secs: 30,
            debug_mode: false,
        }
    }
}

// Override just one field with struct update syntax
let custom = Config {
    timeout_secs: 60,
    ..Config::default()
};

// Serde for JSON serialization (external crate)
// #[derive(Serialize, Deserialize)]
// struct User {
//     #[serde(rename = "userId")]
//     id: u32,
//     name: String,
//     #[serde(skip_serializing_if = "Option::is_none")]
//     email: Option<String>,
// }

// The From/Into traits for type conversion
#[derive(Debug)]
struct Celsius(f64);

#[derive(Debug)]
struct Fahrenheit(f64);

impl From<Celsius> for Fahrenheit {
    fn from(c: Celsius) -> Fahrenheit {
        Fahrenheit(c.0 * 9.0 / 5.0 + 32.0)
    }
}

fn main() {
    let boiling = Celsius(100.0);
    let f: Fahrenheit = boiling.into(); // Into is auto-implemented when From is
    println!("{:?}", f); // Fahrenheit(212.0)
}`,
      },
      {
        type: 'quiz',
        question: 'When should you use `Box<dyn Trait>` instead of generics with `<T: Trait>`?',
        choices: [
          'Always — Box<dyn Trait> is simpler and faster',
          'When you need a collection of different types that all implement the trait, or when you want to hide the concrete type across an API boundary',
          'Never — generics are always better because they have no overhead',
          'Only when the trait has associated types',
        ],
        answer: 1,
        hint: 'Generics (static dispatch) create one function per type. dyn Trait (dynamic dispatch) creates one function for all types, using a vtable at runtime.',
      },
      {
        type: 'exercise',
        title: 'Build a Generic Event System',
        task: `Create a type-safe event emitter using traits and generics:
1. Define an Event trait with an event_type() -> &'static str method
2. Define a Handler<E: Event> trait with a handle(&self, event: &E) method
3. Create an EventBus struct that can register handlers and emit events
4. Implement for multiple event types: UserCreated, OrderPlaced, PaymentFailed
5. Handlers should be stored as Box<dyn Fn(&E)> for flexibility
6. Make EventBus generic over the event type, or use dynamic dispatch to support multiple event types
7. Bonus: add async handler support using async closures`,
        hint: 'For multiple event types, use a HashMap<TypeId, Vec<Box<dyn Any>>> with std::any::TypeId as keys. Each value is a Vec of handlers for that event type. Use Any::downcast_ref to get the concrete type back.',
      },
    ],
  },
]
