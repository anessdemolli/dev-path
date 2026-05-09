import type { Lesson } from './types'

export const pythonLessons: Lesson[] = [
  {
    id: 'py-decorators',
    slug: 'decorators',
    title: 'Decorators — Python\'s Most Powerful Feature',
    description: 'Master decorators from first principles: what they are, how they work, factory decorators, class decorators, and every real-world use case.',
    difficulty: 'intermediate',
    readingTime: 14,
    xp: 90,
    prerequisites: ['functions', 'closures'],
    tags: ['decorators', 'functions', 'metaprogramming', 'advanced'],
    keyTakeaways: [
      'A decorator is just a function that takes a function and returns a function',
      'The @ syntax is pure sugar: @decorator on a function is identical to func = decorator(func)',
      'Use functools.wraps to preserve metadata (name, docstring) of the wrapped function',
      'Decorators with arguments require an extra layer of nesting',
      'Decorators are used in Flask/FastAPI for routing, Django for auth, and everywhere for logging, caching, timing',
    ],
    nextLesson: 'generators',
    sections: [
      {
        type: 'text',
        content: `Decorators are one of Python's most elegant features. Once you understand them, you'll see them everywhere — Flask routes, FastAPI endpoints, Django's @login_required, @property, @classmethod, @staticmethod. They look magical but they're just functions.`,
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'The core idea',
        content: `Python functions are **first-class objects** — you can pass them as arguments, return them from functions, and assign them to variables. Decorators exploit this: they wrap one function with another, adding behavior before/after/around the original.`,
      },
      {
        type: 'code',
        lang: 'python',
        filename: 'decorator_basics.py',
        code: `# A decorator is a function that takes a function and returns a function
def my_decorator(func):
    def wrapper(*args, **kwargs):
        print("Before the function runs")
        result = func(*args, **kwargs)  # Call the original
        print("After the function runs")
        return result
    return wrapper

# These are IDENTICAL:
def greet(name):
    print(f"Hello, {name}!")

# Manual application:
greet = my_decorator(greet)

# Using @ syntax (syntactic sugar for the above):
@my_decorator
def greet(name):
    print(f"Hello, {name}!")

greet("Alice")
# Output:
# Before the function runs
# Hello, Alice!
# After the function runs`,
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Always use functools.wraps',
        content: 'Without `functools.wraps`, your decorated function loses its `__name__`, `__doc__`, and other metadata. This breaks debugging tools, documentation generators, and some frameworks.',
      },
      {
        type: 'code',
        lang: 'python',
        filename: 'functools_wraps.py',
        code: `from functools import wraps

def timer(func):
    import time

    @wraps(func)  # ← Copies name, docstring, etc. from func to wrapper
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed = time.perf_counter() - start
        print(f"{func.__name__} took {elapsed:.4f}s")
        return result
    return wrapper

@timer
def compute(n):
    """Compute the sum of 1..n"""
    return sum(range(n))

compute(10_000_000)  # compute took 0.3210s

# Without @wraps, func.__name__ would be 'wrapper'
# With @wraps, it's correctly 'compute'
print(compute.__name__)  # 'compute' ✓
print(compute.__doc__)   # 'Compute the sum of 1..n' ✓`,
      },
      {
        type: 'text',
        title: 'Practical decorators you\'ll actually build',
        content: `Here are the most common real-world decorators — the ones you'll write (or encounter) in production code:`,
      },
      {
        type: 'code',
        lang: 'python',
        filename: 'real_decorators.py',
        code: `from functools import wraps
import time
import logging

# 1. Retry decorator — essential for network requests
def retry(max_attempts=3, delay=1.0, exceptions=(Exception,)):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            last_exception = None
            for attempt in range(max_attempts):
                try:
                    return func(*args, **kwargs)
                except exceptions as e:
                    last_exception = e
                    if attempt < max_attempts - 1:
                        print(f"Attempt {attempt + 1} failed: {e}. Retrying in {delay}s...")
                        time.sleep(delay)
            raise last_exception
        return wrapper
    return decorator

@retry(max_attempts=3, delay=0.5, exceptions=(ConnectionError, TimeoutError))
def fetch_data(url):
    import urllib.request
    return urllib.request.urlopen(url).read()

# 2. Cache / memoize decorator
def memoize(func):
    cache = {}
    @wraps(func)
    def wrapper(*args):
        if args not in cache:
            cache[args] = func(*args)
        return cache[args]
    return wrapper

@memoize
def fibonacci(n):
    if n <= 1: return n
    return fibonacci(n-1) + fibonacci(n-2)

fibonacci(100)  # instant — recursive calls hit cache

# 3. Rate limiter
def rate_limit(calls_per_second):
    min_interval = 1.0 / calls_per_second
    last_called = [0.0]

    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            elapsed = time.time() - last_called[0]
            wait_time = min_interval - elapsed
            if wait_time > 0:
                time.sleep(wait_time)
            last_called[0] = time.time()
            return func(*args, **kwargs)
        return wrapper
    return decorator

@rate_limit(calls_per_second=2)  # Max 2 API calls per second
def call_api(endpoint):
    ...

# 4. Validate arguments
def validate(*types):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for arg, expected_type in zip(args, types):
                if not isinstance(arg, expected_type):
                    raise TypeError(
                        f"Expected {expected_type.__name__}, got {type(arg).__name__}"
                    )
            return func(*args, **kwargs)
        return wrapper
    return decorator

@validate(str, int)
def repeat(text, times):
    return text * times

repeat("hello", 3)   # "hellohellohello"
repeat("hello", "3") # TypeError: Expected int, got str`,
      },
      {
        type: 'code',
        lang: 'python',
        filename: 'class_decorators.py',
        code: `# Decorators on class METHODS
class User:
    def __init__(self, role):
        self.role = role
        self.logged_in = True

def require_auth(func):
    @wraps(func)
    def wrapper(self, *args, **kwargs):
        if not self.logged_in:
            raise PermissionError("Must be logged in")
        return func(self, *args, **kwargs)
    return wrapper

def require_role(*roles):
    def decorator(func):
        @wraps(func)
        def wrapper(self, *args, **kwargs):
            if self.role not in roles:
                raise PermissionError(f"Requires role: {roles}")
            return func(self, *args, **kwargs)
        return wrapper
    return decorator

class AdminPanel:
    def __init__(self, user):
        self.user = user

    @require_auth
    @require_role("admin", "superuser")
    def delete_user(self, user_id):
        print(f"Deleting user {user_id}")

# Using a class AS a decorator (for stateful decorators)
class CountCalls:
    def __init__(self, func):
        wraps(func)(self)
        self.func = func
        self.count = 0

    def __call__(self, *args, **kwargs):
        self.count += 1
        print(f"Call #{self.count} to {self.func.__name__}")
        return self.func(*args, **kwargs)

@CountCalls
def say_hello():
    print("Hello!")

say_hello()  # Call #1 to say_hello
say_hello()  # Call #2 to say_hello
say_hello.count  # 2`,
      },
      {
        type: 'quiz',
        question: 'What does @wraps(func) do in a decorator?',
        choices: [
          'Wraps the function in a try/except block',
          'Copies the __name__, __doc__, and other metadata from func to wrapper',
          'Makes the function run faster',
          'Prevents the function from being called without arguments',
        ],
        answer: 1,
        hint: 'Without @wraps, debugging and introspection tools see "wrapper" instead of the real function name.',
      },
      {
        type: 'exercise',
        title: 'Build a @deprecated decorator',
        task: `Write a \`@deprecated(message, replacement=None)\` decorator that:
1. Prints a DeprecationWarning when the function is called
2. Includes the function name and the custom message
3. Optionally mentions what to use instead (replacement)
4. Still calls the original function and returns its result

Example:
@deprecated("Use calculate_v2 instead", replacement="calculate_v2")
def calculate(x, y):
    return x + y

calculate(1, 2)
# DeprecationWarning: calculate() is deprecated. Use calculate_v2 instead.
# 3`,
        hint: 'Use the warnings module: import warnings; warnings.warn(..., DeprecationWarning, stacklevel=2). stacklevel=2 makes the warning point to the caller, not your decorator.',
      },
    ],
  },
  {
    id: 'py-generators',
    slug: 'generators',
    title: 'Generators & Iterators — Efficient Python',
    description: 'Master generators: lazy evaluation, infinite sequences, pipelines, send(), and why generators make Python code faster and more memory-efficient.',
    difficulty: 'intermediate',
    readingTime: 12,
    xp: 85,
    prerequisites: ['decorators'],
    tags: ['generators', 'iterators', 'yield', 'memory', 'lazy-evaluation'],
    keyTakeaways: [
      'A generator produces values one at a time — it never builds the whole sequence in memory',
      'yield pauses execution and returns a value; the generator resumes from the same point on next()',
      'Generator expressions: (x*2 for x in range(1000)) vs list: [x*2 for x in range(1000)]',
      'yield from delegates to a sub-generator — essential for recursive generators',
      'Generators support send() for two-way communication — the basis of coroutines',
    ],
    prevLesson: 'decorators',
    sections: [
      {
        type: 'text',
        content: `Generators are one of Python's most powerful features for writing efficient, scalable code. The core idea: instead of computing all values up front and storing them in memory, **produce values one at a time, only when asked**. This is called lazy evaluation.`,
      },
      {
        type: 'code',
        lang: 'python',
        filename: 'generator_vs_list.py',
        code: `import sys

# List: all 1 million numbers in memory at once
numbers_list = [x ** 2 for x in range(1_000_000)]
print(sys.getsizeof(numbers_list))  # ~8 MB

# Generator: only produces ONE number at a time
numbers_gen = (x ** 2 for x in range(1_000_000))
print(sys.getsizeof(numbers_gen))   # ~104 bytes (!!)

# Both work identically for iteration:
for n in numbers_gen:
    if n > 100: break  # Generator stops producing — saves all remaining work

# For simple cases, use generator expressions:
total = sum(x ** 2 for x in range(1_000_000))  # Never builds a list
first_even = next(x for x in range(100) if x % 2 == 0)  # Gets first match`,
      },
      {
        type: 'code',
        lang: 'python',
        filename: 'yield_mechanics.py',
        code: `# yield keyword turns a function into a generator
def count_up(start, stop):
    current = start
    while current <= stop:
        yield current   # Pause here, return current value
        current += 1    # Resume here on next()

gen = count_up(1, 5)
print(type(gen))     # <class 'generator'>

print(next(gen))     # 1 — runs until first yield, returns value, pauses
print(next(gen))     # 2 — resumes after yield, runs to next yield
print(next(gen))     # 3

# Iterate normally:
for n in count_up(1, 3):
    print(n)  # 1, 2, 3

# Under the hood, for loops call:
# iter(obj) to get an iterator
# next(iterator) repeatedly until StopIteration

# Infinite generators — impossible with lists!
def fibonacci():
    a, b = 0, 1
    while True:         # Infinite loop is fine — lazy evaluation!
        yield a
        a, b = b, a + b

fib = fibonacci()
print([next(fib) for _ in range(10)])
# [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]`,
      },
      {
        type: 'code',
        lang: 'python',
        filename: 'generator_pipelines.py',
        code: `# Generators compose beautifully into data pipelines
# Each stage pulls from the previous — all lazy!

def read_large_file(filepath):
    with open(filepath) as f:
        for line in f:          # Reads ONE line at a time
            yield line.strip()

def filter_non_empty(lines):
    for line in lines:
        if line:                # Skip empty lines
            yield line

def parse_csv_row(lines):
    for line in lines:
        yield line.split(',')   # Split into fields

def filter_by_column(rows, col_index, value):
    for row in rows:
        if len(row) > col_index and row[col_index] == value:
            yield row

# Build the pipeline — NOTHING runs yet!
lines = read_large_file("huge_dataset.csv")  # 10GB file, no problem
non_empty = filter_non_empty(lines)
rows = parse_csv_row(non_empty)
uk_users = filter_by_column(rows, 3, "UK")

# NOW data flows through the pipeline, one item at a time:
for user in uk_users:
    print(user)  # Process one row, then get the next

# This uses O(1) memory regardless of file size!`,
      },
      {
        type: 'code',
        lang: 'python',
        filename: 'yield_from.py',
        code: `# yield from — delegate to a sub-generator
def flatten(nested):
    for item in nested:
        if isinstance(item, list):
            yield from flatten(item)  # Recursively yield from sub-list
        else:
            yield item

list(flatten([1, [2, [3, [4, 5]], 6], 7]))
# [1, 2, 3, 4, 5, 6, 7]

# yield from is also useful for chaining generators:
def chain(*iterables):
    for iterable in iterables:
        yield from iterable  # Yield every item from each iterable

list(chain([1, 2], [3, 4], [5, 6]))  # [1, 2, 3, 4, 5, 6]

# This is exactly how itertools.chain works internally!`,
      },
      {
        type: 'code',
        lang: 'python',
        filename: 'send_generators.py',
        code: `# Advanced: send() — two-way communication with generators
# This is the foundation of Python's async/coroutines

def accumulator():
    total = 0
    while True:
        value = yield total   # yield sends 'total' out, receives 'value' in
        if value is None:
            break
        total += value

gen = accumulator()
next(gen)        # Must prime the generator (advance to first yield)
gen.send(10)     # total = 10
gen.send(20)     # total = 30
gen.send(5)      # total = 35
gen.send(None)   # Stops the generator (StopIteration)

# Real use: co-routines for async I/O (before async/await was added)
def average():
    total = 0
    count = 0
    average = None
    while True:
        value = yield average
        if value is None: return
        total += value
        count += 1
        average = total / count

calc = average()
next(calc)           # Prime
calc.send(10)        # 10.0
calc.send(20)        # 15.0
calc.send(30)        # 20.0`,
      },
      {
        type: 'quiz',
        question: 'What is the memory difference between `[x**2 for x in range(1_000_000)]` and `(x**2 for x in range(1_000_000))`?',
        choices: [
          'No difference — both store all values in memory',
          'The generator uses ~8MB, the list uses ~104 bytes',
          'The list uses ~8MB, the generator uses ~104 bytes',
          'The generator is always faster',
        ],
        answer: 2,
        hint: 'Generators are lazy — they produce values on demand without storing the whole sequence.',
      },
    ],
  },
  {
    id: 'py-dataclasses',
    slug: 'dataclasses-and-typing',
    title: 'Dataclasses, Type Hints & Pydantic',
    description: 'Write clean, validated, self-documenting Python with dataclasses, TypedDict, Protocol, and Pydantic for production-grade data validation.',
    difficulty: 'intermediate',
    readingTime: 13,
    xp: 80,
    prerequisites: ['decorators'],
    tags: ['dataclasses', 'typing', 'pydantic', 'validation', 'type-hints'],
    keyTakeaways: [
      '@dataclass auto-generates __init__, __repr__, __eq__ from field annotations',
      'Use field() for defaults, default_factory, metadata, and validation',
      'Type hints do NOT enforce types at runtime in plain Python — use Pydantic for that',
      'Protocol lets you define structural typing (duck typing with type checking)',
      'Pydantic is the standard for validated data models in FastAPI and production Python',
    ],
    prevLesson: 'generators',
    sections: [
      {
        type: 'text',
        content: `Python 3.7+ dataclasses and the typing module transformed how Python code is written. Combined with Pydantic, you get the expressiveness of Python with the safety of a typed language — without losing Python's flexibility.`,
      },
      {
        type: 'code',
        lang: 'python',
        filename: 'dataclass_basics.py',
        code: `from dataclasses import dataclass, field
from typing import Optional
from datetime import datetime

# Without dataclass — so much boilerplate:
class UserOld:
    def __init__(self, name: str, email: str, age: int):
        self.name = name
        self.email = email
        self.age = age
    def __repr__(self):
        return f"User(name={self.name!r}, email={self.email!r})"
    def __eq__(self, other):
        return isinstance(other, User) and self.__dict__ == other.__dict__

# With @dataclass — auto-generates all of the above:
@dataclass
class User:
    name: str
    email: str
    age: int
    created_at: datetime = field(default_factory=datetime.now)
    tags: list[str] = field(default_factory=list)  # ← NEVER use [] as default!
    bio: Optional[str] = None

# Usage:
alice = User("Alice", "alice@example.com", 28)
bob = User("Bob", "bob@example.com", 32, tags=["admin", "beta"])

print(alice)   # User(name='Alice', email='alice@example.com', age=28, ...)
alice == bob   # False — __eq__ compares all fields
alice == User("Alice", "alice@example.com", 28)  # True

# Frozen dataclasses (immutable — like a namedtuple but better):
@dataclass(frozen=True)
class Point:
    x: float
    y: float

    def distance_to(self, other: 'Point') -> float:
        return ((self.x - other.x)**2 + (self.y - other.y)**2) ** 0.5

p1 = Point(0, 0)
p2 = Point(3, 4)
p1.distance_to(p2)  # 5.0
p1.x = 10  # FrozenInstanceError — immutable!
hash(p1)   # Frozen dataclasses are hashable — can be dict keys/set members`,
      },
      {
        type: 'code',
        lang: 'python',
        filename: 'typing_advanced.py',
        code: `from typing import Protocol, TypeVar, Generic, TypeAlias, runtime_checkable

# Protocol — structural typing (duck typing with type safety)
@runtime_checkable
class Drawable(Protocol):
    def draw(self) -> None: ...
    def resize(self, factor: float) -> None: ...

class Circle:
    def draw(self) -> None: print("Drawing circle")
    def resize(self, factor: float) -> None: ...

class Square:
    def draw(self) -> None: print("Drawing square")
    def resize(self, factor: float) -> None: ...

# Both work — no inheritance needed! Just structural matching.
def render(shape: Drawable) -> None:
    shape.draw()

render(Circle())  # Works!
render(Square())  # Works!
isinstance(Circle(), Drawable)  # True (with @runtime_checkable)

# TypeVar — generic functions
T = TypeVar('T')

def first(lst: list[T]) -> T:
    return lst[0]

first([1, 2, 3])     # int
first(["a", "b"])    # str — type checker knows it returns str

# Generic classes
class Stack(Generic[T]):
    def __init__(self) -> None:
        self._items: list[T] = []

    def push(self, item: T) -> None:
        self._items.append(item)

    def pop(self) -> T:
        return self._items.pop()

stack: Stack[int] = Stack()
stack.push(1)
stack.push(2)
stack.pop()  # Type checker knows this is int`,
      },
      {
        type: 'code',
        lang: 'python',
        filename: 'pydantic_models.py',
        code: `from pydantic import BaseModel, EmailStr, field_validator, model_validator
from pydantic import Field
from typing import Optional
from datetime import datetime

# Pydantic: runtime validation + type coercion
class User(BaseModel):
    id: int
    name: str = Field(min_length=2, max_length=50)
    email: str  # Use EmailStr with: pip install pydantic[email]
    age: int = Field(gt=0, lt=150)
    tags: list[str] = []
    created_at: datetime = Field(default_factory=datetime.now)

    # Custom field validator
    @field_validator('name')
    @classmethod
    def name_must_not_contain_numbers(cls, v: str) -> str:
        if any(char.isdigit() for char in v):
            raise ValueError("Name must not contain numbers")
        return v.strip()

    # Cross-field validator
    @model_validator(mode='after')
    def check_admin_has_tag(self) -> 'User':
        if self.age < 18 and 'admin' in self.tags:
            raise ValueError("Admins must be 18+")
        return self

# Pydantic coerces types and validates:
user = User(id="42", name="Alice", email="alice@example.com", age="28")
# Notice: id and age are strings — Pydantic converts them to int!
type(user.id)   # int
type(user.age)  # int

# Invalid data raises ValidationError with detailed info:
try:
    bad = User(id=1, name="A", email="not-an-email", age=-5)
except Exception as e:
    print(e)
# 2 validation errors:
# name: String should have at least 2 characters
# age: Input should be greater than 0

# Convert to/from dict/JSON:
user.model_dump()          # {"id": 42, "name": "Alice", ...}
user.model_dump_json()     # '{"id": 42, "name": "Alice", ...}'
User.model_validate({"id": 1, "name": "Bob", ...})  # From dict`,
      },
    ],
  },
]
