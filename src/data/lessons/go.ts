import type { Lesson } from './types'

export const goLessons: Lesson[] = [
  {
    id: 'go-goroutines',
    slug: 'goroutines-and-channels',
    title: 'Goroutines & Channels: Go\'s Concurrency Model',
    description: 'Understand Go\'s CSP-based concurrency from first principles. Learn goroutines, channels, select, and real patterns like worker pools and fan-out/fan-in.',
    difficulty: 'intermediate',
    readingTime: 24,
    xp: 275,
    prerequisites: ['basic Go syntax', 'functions', 'structs'],
    tags: ['go', 'goroutines', 'channels', 'concurrency', 'csp'],
    keyTakeaways: [
      'Goroutines are multiplexed onto OS threads by the Go scheduler — not 1:1 with threads',
      'Channels are typed, synchronized communication pipes between goroutines',
      'Buffered channels decouple send and receive; unbuffered channels synchronize',
      'select lets a goroutine wait on multiple channel operations simultaneously',
      'Always think about goroutine lifetime — who starts it, who stops it, how to avoid leaks',
    ],
    sections: [
      {
        type: 'text',
        title: 'Goroutines: Lightweight Threads',
        content: 'A goroutine is a function executing concurrently with other goroutines in the same address space. They\'re lightweight — you can run millions concurrently. The Go scheduler multiplexes goroutines across a pool of OS threads (GOMAXPROCS threads by default, equal to CPU count).\n\nStarting a goroutine is as simple as `go func()`. The runtime handles scheduling, stack growth, and cleanup. Goroutine stacks start at ~2KB and grow dynamically — compared to OS threads at 1-8MB fixed.',
      },
      {
        type: 'code',
        title: 'Goroutine Basics and sync.WaitGroup',
        lang: 'go',
        filename: 'goroutines.go',
        code: `package main

import (
	"fmt"
	"sync"
	"time"
)

func worker(id int, wg *sync.WaitGroup) {
	defer wg.Done() // decrements counter when function returns
	fmt.Printf("Worker %d starting\n", id)
	time.Sleep(time.Second)
	fmt.Printf("Worker %d done\n", id)
}

func main() {
	var wg sync.WaitGroup

	for i := 1; i <= 5; i++ {
		wg.Add(1) // increment before launching goroutine
		go worker(i, &wg)
	}

	wg.Wait() // blocks until counter reaches 0
	fmt.Println("All workers done")
}

// COMMON MISTAKE: launching goroutine in loop with closure
func badLoop() {
	for i := 0; i < 5; i++ {
		go func() {
			fmt.Println(i) // BUG: all goroutines capture same 'i'
		}()
	}
	// Prints: 5 5 5 5 5 (or similar)
}

// CORRECT: pass value as argument
func goodLoop() {
	for i := 0; i < 5; i++ {
		go func(n int) {
			fmt.Println(n) // each goroutine gets its own copy
		}(i)
	}
}`,
      },
      {
        type: 'text',
        title: 'Channels: Communication Between Goroutines',
        content: 'Go\'s concurrency mantra: **"Don\'t communicate by sharing memory; share memory by communicating."** Channels implement this — they\'re typed pipes that you send values into and receive values from.\n\nChannels enforce synchronization automatically. An unbuffered channel (`make(chan T)`) blocks the sender until a receiver is ready, and vice versa. This eliminates whole classes of race conditions.',
      },
      {
        type: 'code',
        title: 'Unbuffered vs Buffered Channels',
        lang: 'go',
        filename: 'channels.go',
        code: `package main

import "fmt"

func main() {
	// Unbuffered channel — sender blocks until receiver is ready
	ch := make(chan int)

	go func() {
		ch <- 42 // blocks until main goroutine receives
	}()

	val := <-ch // blocks until goroutine sends
	fmt.Println(val) // 42

	// Buffered channel — sender only blocks when buffer is full
	buffered := make(chan string, 3)

	// These don't block — buffer absorbs them
	buffered <- "first"
	buffered <- "second"
	buffered <- "third"

	// This WOULD block — buffer is full
	// buffered <- "fourth"

	fmt.Println(<-buffered) // "first"
	fmt.Println(<-buffered) // "second"
	fmt.Println(<-buffered) // "third"

	// Ranging over a channel
	nums := make(chan int)
	go func() {
		for i := 0; i < 5; i++ {
			nums <- i
		}
		close(nums) // MUST close to end the range loop
	}()

	for n := range nums {
		fmt.Println(n) // 0, 1, 2, 3, 4
	}

	// Check if channel is closed
	val2, ok := <-nums
	fmt.Println(val2, ok) // 0 false — zero value, channel closed
}`,
      },
      {
        type: 'code',
        title: 'select: Non-Blocking Multi-Channel Operations',
        lang: 'go',
        filename: 'select.go',
        code: `package main

import (
	"fmt"
	"time"
)

func main() {
	ch1 := make(chan string)
	ch2 := make(chan string)

	go func() {
		time.Sleep(100 * time.Millisecond)
		ch1 <- "one"
	}()

	go func() {
		time.Sleep(200 * time.Millisecond)
		ch2 <- "two"
	}()

	// select waits until one case is ready, then executes it
	for i := 0; i < 2; i++ {
		select {
		case msg := <-ch1:
			fmt.Println("ch1:", msg)
		case msg := <-ch2:
			fmt.Println("ch2:", msg)
		}
	}

	// Non-blocking with default case
	ch3 := make(chan int, 1)
	select {
	case val := <-ch3:
		fmt.Println("received:", val)
	default:
		fmt.Println("no value ready") // runs immediately if ch3 is empty
	}

	// Timeout pattern
	result := make(chan string, 1)
	go func() {
		time.Sleep(2 * time.Second)
		result <- "data"
	}()

	select {
	case data := <-result:
		fmt.Println("got:", data)
	case <-time.After(500 * time.Millisecond):
		fmt.Println("timeout! operation took too long")
	}
}`,
      },
      {
        type: 'code',
        title: 'Worker Pool Pattern',
        lang: 'go',
        filename: 'worker-pool.go',
        code: `package main

import (
	"fmt"
	"sync"
)

type Job struct {
	ID   int
	Data string
}

type Result struct {
	JobID  int
	Output string
}

func workerPool(numWorkers int, jobs <-chan Job, results chan<- Result) {
	var wg sync.WaitGroup

	for i := 0; i < numWorkers; i++ {
		wg.Add(1)
		workerID := i
		go func() {
			defer wg.Done()
			for job := range jobs { // exits when jobs channel is closed
				output := fmt.Sprintf("worker-%d processed: %s", workerID, job.Data)
				results <- Result{JobID: job.ID, Output: output}
			}
		}()
	}

	// Close results after all workers finish
	go func() {
		wg.Wait()
		close(results)
	}()
}

func main() {
	const numJobs = 10
	const numWorkers = 3

	jobs := make(chan Job, numJobs)
	results := make(chan Result, numJobs)

	// Start worker pool
	workerPool(numWorkers, jobs, results)

	// Send jobs
	for i := 0; i < numJobs; i++ {
		jobs <- Job{ID: i, Data: fmt.Sprintf("task-%d", i)}
	}
	close(jobs) // signal no more jobs

	// Collect results
	for result := range results {
		fmt.Printf("Job %d: %s\n", result.JobID, result.Output)
	}
}`,
      },
      {
        type: 'code',
        title: 'Fan-Out / Fan-In Pipeline',
        lang: 'go',
        filename: 'pipeline.go',
        code: `package main

import (
	"fmt"
	"sync"
)

// Stage 1: generate numbers
func generate(nums ...int) <-chan int {
	out := make(chan int)
	go func() {
		for _, n := range nums {
			out <- n
		}
		close(out)
	}()
	return out
}

// Stage 2: square each number (can be run in multiple goroutines)
func square(in <-chan int) <-chan int {
	out := make(chan int)
	go func() {
		for n := range in {
			out <- n * n
		}
		close(out)
	}()
	return out
}

// Fan-out: distribute work across multiple goroutines
func fanOut(in <-chan int, numWorkers int) []<-chan int {
	channels := make([]<-chan int, numWorkers)
	for i := 0; i < numWorkers; i++ {
		channels[i] = square(in)
	}
	return channels
}

// Fan-in: merge multiple channels into one
func merge(channels ...<-chan int) <-chan int {
	var wg sync.WaitGroup
	out := make(chan int)

	output := func(ch <-chan int) {
		defer wg.Done()
		for val := range ch {
			out <- val
		}
	}

	wg.Add(len(channels))
	for _, ch := range channels {
		go output(ch)
	}

	go func() {
		wg.Wait()
		close(out)
	}()

	return out
}

func main() {
	nums := generate(1, 2, 3, 4, 5, 6, 7, 8, 9)
	workers := fanOut(nums, 3)
	results := merge(workers...)

	for result := range results {
		fmt.Println(result) // order not guaranteed
	}
}`,
      },
      {
        type: 'code',
        title: 'Goroutine Cancellation with context',
        lang: 'go',
        filename: 'cancellation.go',
        code: `package main

import (
	"context"
	"fmt"
	"time"
)

func doWork(ctx context.Context, id int) {
	for {
		select {
		case <-ctx.Done():
			fmt.Printf("worker %d cancelled: %v\n", id, ctx.Err())
			return
		default:
			fmt.Printf("worker %d doing work...\n", id)
			time.Sleep(200 * time.Millisecond)
		}
	}
}

func main() {
	// Context with cancel
	ctx, cancel := context.WithCancel(context.Background())

	for i := 1; i <= 3; i++ {
		go doWork(ctx, i)
	}

	time.Sleep(600 * time.Millisecond)
	cancel() // signal all goroutines to stop
	time.Sleep(100 * time.Millisecond) // let them clean up
	fmt.Println("done")

	// Context with timeout
	ctx2, cancel2 := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel2() // always defer cancel to avoid resource leaks

	// Simulate HTTP call with context
	ch := make(chan string, 1)
	go func() {
		time.Sleep(3 * time.Second)
		ch <- "response"
	}()

	select {
	case response := <-ch:
		fmt.Println("got:", response)
	case <-ctx2.Done():
		fmt.Println("request timed out:", ctx2.Err())
	}
}`,
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Common Goroutine Leaks',
        content: `Goroutine leaks are a major source of memory issues in Go:\n\n1. **Unbuffered channel with no receiver** — goroutine blocks forever sending to a channel nobody reads\n2. **Missing close()** — range loop on a channel never exits if channel is never closed\n3. **No cancellation** — long-running goroutines with no way to signal them to stop\n4. **Goroutine waiting on mutex** that's never unlocked\n\nAlways ask: "For every goroutine I start, when does it end and who is responsible for ending it?"`,
      },
      {
        type: 'quiz',
        question: 'What happens when you send to an unbuffered channel and there is no goroutine waiting to receive?',
        choices: [
          'The value is dropped silently',
          'A panic occurs',
          'The sending goroutine blocks until a receiver is ready',
          'The runtime creates a temporary buffer to hold the value',
        ],
        answer: 2,
        hint: 'Unbuffered channels are a synchronization point — both sender and receiver must be ready simultaneously.',
      },
      {
        type: 'exercise',
        title: 'Rate-Limited Concurrent HTTP Fetcher',
        task: `Build a concurrent URL fetcher with rate limiting:
1. Accept a slice of URLs to fetch
2. Use a worker pool (5 workers max) to fetch concurrently
3. Rate limit to 10 requests per second using a ticker channel
4. Collect results (URL, status code, error) in a results channel
5. Cancel all pending requests after 10 seconds using context.WithTimeout
6. Return a summary: how many succeeded, failed, and timed out`,
        hint: 'Use a semaphore channel (make(chan struct{}, 5)) for the worker pool. Use time.NewTicker for rate limiting. Pass context to http.NewRequestWithContext.',
      },
    ],
  },
  {
    id: 'go-interfaces',
    slug: 'interfaces-and-composition',
    title: 'Interfaces & Composition in Go',
    description: 'Go\'s implicit interfaces and composition model enable flexible, testable code without inheritance. Learn interface design, embedding, and common patterns.',
    difficulty: 'intermediate',
    readingTime: 18,
    xp: 225,
    prerequisites: ['goroutines-and-channels'],
    tags: ['go', 'interfaces', 'composition', 'embedding', 'design-patterns'],
    keyTakeaways: [
      'Go interfaces are implicit — no "implements" keyword needed',
      'Small interfaces are better — prefer io.Reader over large interface hierarchies',
      'Interface composition: embed multiple interfaces to build larger contracts',
      'Struct embedding for code reuse without inheritance',
      'Empty interface{} (any) and type assertions/switches for runtime type handling',
    ],
    sections: [
      {
        type: 'text',
        title: 'Implicit Interface Satisfaction',
        content: 'In Go, interfaces are **satisfied implicitly**. If your type has all the methods an interface requires, it satisfies that interface — no declaration needed. This means types and interfaces are decoupled at the source code level.\n\nYou can write a type in one package and have it satisfy an interface defined in another package — even if the original package doesn\'t know about the interface. This is incredibly powerful for testing, extension, and dependency inversion.',
      },
      {
        type: 'code',
        title: 'Defining and Implementing Interfaces',
        lang: 'go',
        filename: 'interfaces.go',
        code: `package main

import (
	"fmt"
	"math"
)

// Interface definition
type Shape interface {
	Area() float64
	Perimeter() float64
}

// Types satisfy the interface implicitly
type Circle struct {
	Radius float64
}

func (c Circle) Area() float64 {
	return math.Pi * c.Radius * c.Radius
}

func (c Circle) Perimeter() float64 {
	return 2 * math.Pi * c.Radius
}

type Rectangle struct {
	Width, Height float64
}

func (r Rectangle) Area() float64 {
	return r.Width * r.Height
}

func (r Rectangle) Perimeter() float64 {
	return 2 * (r.Width + r.Height)
}

// Function accepts any Shape — polymorphic
func printShapeInfo(s Shape) {
	fmt.Printf("Area: %.2f, Perimeter: %.2f\n", s.Area(), s.Perimeter())
}

func main() {
	shapes := []Shape{
		Circle{Radius: 5},
		Rectangle{Width: 4, Height: 3},
	}

	for _, s := range shapes {
		printShapeInfo(s)
	}

	// Interface value holds (type, value) pair
	var s Shape = Circle{Radius: 3}
	fmt.Printf("Type: %T, Value: %v\n", s, s)
}`,
      },
      {
        type: 'code',
        title: 'Small Interfaces and the Standard Library',
        lang: 'go',
        filename: 'small-interfaces.go',
        code: `package main

import (
	"fmt"
	"io"
	"strings"
)

// io.Reader — just ONE method
// type Reader interface {
//     Read(p []byte) (n int, err error)
// }

// io.Writer — just ONE method
// type Writer interface {
//     Write(p []byte) (n int, err error)
// }

// Function that works with ANY reader — files, HTTP bodies, strings, etc.
func countBytes(r io.Reader) (int, error) {
	buf := make([]byte, 512)
	total := 0
	for {
		n, err := r.Read(buf)
		total += n
		if err == io.EOF {
			return total, nil
		}
		if err != nil {
			return total, err
		}
	}
}

// Implement io.Writer for custom output
type UpperWriter struct {
	inner io.Writer
}

func (u UpperWriter) Write(p []byte) (int, error) {
	upper := strings.ToUpper(string(p))
	return u.inner.Write([]byte(upper))
}

func main() {
	// strings.NewReader implements io.Reader
	r := strings.NewReader("Hello, World!")
	n, _ := countBytes(r)
	fmt.Printf("Bytes: %d\n", n) // 13

	// Use our custom writer with fmt.Fprintf
	uw := UpperWriter{inner: io.Discard}
	fmt.Fprintf(uw, "hello world") // writes "HELLO WORLD" to discard
}`,
      },
      {
        type: 'code',
        title: 'Interface Composition',
        lang: 'go',
        filename: 'interface-composition.go',
        code: `package main

import "io"

// Compose interfaces from smaller ones
type ReadWriter interface {
	io.Reader
	io.Writer
}

type ReadWriteCloser interface {
	io.Reader
	io.Writer
	io.Closer
}

// Build a custom interface hierarchy
type Logger interface {
	Log(message string)
}

type LeveledLogger interface {
	Logger
	Debug(message string)
	Error(message string)
}

// Stringer interface — used by fmt package
type Stringer interface {
	String() string
}

// Implement Stringer for custom formatting
type Point struct {
	X, Y int
}

func (p Point) String() string {
	return fmt.Sprintf("(%d, %d)", p.X, p.Y)
}

// fmt.Println automatically calls String() if it exists
// fmt.Println(Point{3, 4}) → "(3, 4)"

// error interface — built-in, just one method
type error interface {
	Error() string
}

// Custom error type
type ValidationError struct {
	Field   string
	Message string
}

func (e *ValidationError) Error() string {
	return fmt.Sprintf("validation error on field '%s': %s", e.Field, e.Message)
}`,
      },
      {
        type: 'code',
        title: 'Struct Embedding for Composition',
        lang: 'go',
        filename: 'embedding.go',
        code: `package main

import "fmt"

// Base type
type Animal struct {
	Name string
}

func (a Animal) Speak() string {
	return "..."
}

func (a Animal) Describe() string {
	return fmt.Sprintf("I am %s", a.Name)
}

// Dog embeds Animal — gets all its methods
type Dog struct {
	Animal        // promoted fields and methods
	Breed  string
}

// Override Speak — still has Describe from Animal
func (d Dog) Speak() string {
	return "Woof!"
}

// Embedding an interface in a struct
type Logger struct {
	io.Writer // embeds the interface — must be set at initialization
}

func (l *Logger) Log(msg string) {
	fmt.Fprintln(l.Writer, "[LOG]", msg)
}

// Embedding for middleware/decorator pattern
type MetricsDB struct {
	*sql.DB        // embed actual DB, inherit all methods
	// add metrics tracking
}

func (m *MetricsDB) Query(query string, args ...any) (*sql.Rows, error) {
	start := time.Now()
	rows, err := m.DB.Query(query, args...) // delegate to embedded
	trackMetric("query", time.Since(start))
	return rows, err
}

func main() {
	d := Dog{Animal: Animal{Name: "Rex"}, Breed: "Labrador"}

	fmt.Println(d.Speak())       // "Woof!" — Dog's version
	fmt.Println(d.Describe())    // "I am Rex" — promoted from Animal
	fmt.Println(d.Name)          // "Rex" — promoted field
	fmt.Println(d.Animal.Speak()) // "..." — explicit access to embedded
}`,
      },
      {
        type: 'code',
        title: 'Type Assertions and Type Switches',
        lang: 'go',
        filename: 'type-assertions.go',
        code: `package main

import "fmt"

func describe(i interface{}) {
	// Type assertion: extract concrete value
	// Panics if wrong type (don't use this form unless you're sure)
	// s := i.(string)

	// Safe type assertion with ok check
	if s, ok := i.(string); ok {
		fmt.Printf("string: %q\n", s)
		return
	}

	// Type switch: cleaner for multiple types
	switch v := i.(type) {
	case int:
		fmt.Printf("int: %d\n", v)
	case string:
		fmt.Printf("string: %s\n", v)
	case bool:
		fmt.Printf("bool: %v\n", v)
	case []int:
		fmt.Printf("[]int with %d elements\n", len(v))
	case fmt.Stringer: // interface case!
		fmt.Printf("Stringer: %s\n", v.String())
	case nil:
		fmt.Println("nil value")
	default:
		fmt.Printf("unknown type: %T\n", v)
	}
}

// Real pattern: error type switch
func handleError(err error) {
	switch e := err.(type) {
	case *ValidationError:
		fmt.Printf("Fix field '%s': %s\n", e.Field, e.Message)
	case *NetworkError:
		if e.Temporary {
			fmt.Println("Temporary error, will retry")
		}
	default:
		fmt.Println("Unexpected error:", err)
	}
}`,
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Interface Design Principles',
        content: `**Rob Pike's rule:** "The bigger the interface, the weaker the abstraction." Prefer many small interfaces over one large one.\n\n**Accept interfaces, return structs:** Functions should accept interfaces (flexible) but return concrete types (informative). Callers can always assign a concrete type to an interface, but they can't do the reverse without a type assertion.\n\n**Define interfaces where they're used:** Don't define interfaces in the package that implements them. Define them in the package that consumes them. This avoids circular imports and makes the dependency direction clear.`,
      },
      {
        type: 'quiz',
        question: 'A function accepts `io.Writer`. Which of these can you pass to it?',
        choices: [
          'Only *os.File, since that\'s what io.Writer was designed for',
          'Any type that has a Write([]byte) (int, error) method — os.File, bytes.Buffer, http.ResponseWriter, your custom types, etc.',
          'Only types from the io package',
          'Any type — io.Writer accepts all types through implicit conversion',
        ],
        answer: 1,
        hint: 'Go\'s interface satisfaction is implicit — any type with the right methods qualifies.',
      },
      {
        type: 'exercise',
        title: 'Plugin System with Interfaces',
        task: `Build a simple plugin system for a data processing pipeline:
1. Define a Processor interface with Process(data []byte) ([]byte, error) and Name() string methods
2. Implement 3 processors: CompressProcessor (gzip), EncryptProcessor (base64 for simplicity), LogProcessor (writes to io.Writer)
3. Build a Pipeline struct that holds a slice of Processors and runs them in sequence
4. The Pipeline itself should implement Processor (so pipelines can be nested)
5. Add a Registry map[string]Processor so processors can be looked up by name
6. Write a function that builds a pipeline from a list of processor names`,
        hint: 'Use gzip.NewWriter for compression. The Pipeline.Process method loops through processors and passes output of each as input to the next. For the registry, use a map[string]Processor and return error if name not found.',
      },
    ],
  },
  {
    id: 'go-error-handling',
    slug: 'error-handling-and-stdlib',
    title: 'Error Handling & The Go Standard Library',
    description: 'Go\'s explicit error handling isn\'t verbose — it\'s precise. Learn idiomatic error wrapping, custom error types, and the most useful stdlib packages.',
    difficulty: 'intermediate',
    readingTime: 20,
    xp: 200,
    prerequisites: ['interfaces-and-composition'],
    tags: ['go', 'errors', 'stdlib', 'http', 'json', 'testing'],
    keyTakeaways: [
      'errors.Is and errors.As for unwrapping error chains',
      'fmt.Errorf with %w for adding context without losing the original error',
      'net/http for building HTTP servers and clients idiomatically',
      'encoding/json with struct tags for JSON marshaling/unmarshaling',
      'testing package — table-driven tests, subtests, and benchmarks',
    ],
    sections: [
      {
        type: 'text',
        title: 'Why Explicit Error Handling?',
        content: 'Go\'s error handling is explicit by design. Errors are values — the `error` interface — not exceptions that unwind the stack. You must handle or propagate them explicitly. This might seem verbose, but it forces you to think about failure modes at every step.\n\nThe result: Go programs tend to be resilient. You can\'t accidentally swallow an error because you forgot a try/catch. Every error is visible in the code.',
      },
      {
        type: 'code',
        title: 'Error Wrapping and Unwrapping',
        lang: 'go',
        filename: 'errors.go',
        code: `package main

import (
	"errors"
	"fmt"
)

// Sentinel errors — for checking specific conditions
var (
	ErrNotFound     = errors.New("not found")
	ErrUnauthorized = errors.New("unauthorized")
)

// Custom error type with extra context
type DatabaseError struct {
	Query string
	Err   error
}

func (e *DatabaseError) Error() string {
	return fmt.Sprintf("database error for query %q: %v", e.Query, e.Err)
}

// Unwrap allows errors.Is/As to look inside
func (e *DatabaseError) Unwrap() error {
	return e.Err
}

func queryDB(query string) error {
	// Simulate error with context — %w wraps the error
	return &DatabaseError{
		Query: query,
		Err:   fmt.Errorf("connection refused: %w", ErrNotFound),
	}
}

func getUser(id int) error {
	err := queryDB("SELECT * FROM users WHERE id = ?")
	if err != nil {
		return fmt.Errorf("getUser(%d): %w", id, err)
	}
	return nil
}

func main() {
	err := getUser(42)
	if err == nil {
		return
	}

	fmt.Println(err) // Full chain: getUser(42): database error for query...: not found

	// errors.Is: checks entire error chain for sentinel
	fmt.Println(errors.Is(err, ErrNotFound)) // true — found deep in chain

	// errors.As: extract specific error type from chain
	var dbErr *DatabaseError
	if errors.As(err, &dbErr) {
		fmt.Println("Failed query:", dbErr.Query)
	}

	// DON'T: lose the original error
	// return fmt.Errorf("something failed") // wraps without original

	// DO: wrap with %w to preserve chain
	// return fmt.Errorf("context: %w", originalErr)
}`,
      },
      {
        type: 'code',
        title: 'HTTP Server with net/http',
        lang: 'go',
        filename: 'http-server.go',
        code: `package main

import (
	"encoding/json"
	"log"
	"net/http"
	"strconv"
	"strings"
)

type User struct {
	ID    int    \`json:"id"\`
	Name  string \`json:"name"\`
	Email string \`json:"email,omitempty"\`
}

// Handler function signature: func(w http.ResponseWriter, r *http.Request)
func usersHandler(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodGet:
		users := []User{{ID: 1, Name: "Alice"}, {ID: 2, Name: "Bob"}}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(users)

	case http.MethodPost:
		var user User
		if err := json.NewDecoder(r.Body).Decode(&user); err != nil {
			http.Error(w, "invalid JSON", http.StatusBadRequest)
			return
		}

		// Save user...
		user.ID = 3
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusCreated)
		json.NewEncoder(w).Encode(user)

	default:
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
	}
}

// Middleware pattern
func loggingMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		log.Printf("%s %s", r.Method, r.URL.Path)
		next.ServeHTTP(w, r)
	})
}

func authMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		token := r.Header.Get("Authorization")
		if !strings.HasPrefix(token, "Bearer ") {
			http.Error(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("/api/users", usersHandler)

	// Chain middleware
	handler := loggingMiddleware(authMiddleware(mux))

	server := &http.Server{
		Addr:    ":8080",
		Handler: handler,
	}

	log.Println("Server starting on :8080")
	log.Fatal(server.ListenAndServe())
}`,
      },
      {
        type: 'code',
        title: 'JSON Encoding with Struct Tags',
        lang: 'go',
        filename: 'json.go',
        code: `package main

import (
	"encoding/json"
	"fmt"
	"time"
)

type Product struct {
	ID          int       \`json:"id"\`
	Name        string    \`json:"name"\`
	Price       float64   \`json:"price"\`
	Description string    \`json:"description,omitempty"\` // omit if empty
	Tags        []string  \`json:"tags"\`
	CreatedAt   time.Time \`json:"created_at"\`
	Internal    string    \`json:"-"\`  // never serialize this field
}

func main() {
	// Marshal: Go → JSON
	p := Product{
		ID:        1,
		Name:      "Widget",
		Price:     9.99,
		Tags:      []string{"tool", "hardware"},
		CreatedAt: time.Now(),
		Internal:  "never in JSON",
	}

	data, err := json.MarshalIndent(p, "", "  ")
	if err != nil {
		panic(err)
	}
	fmt.Println(string(data))

	// Unmarshal: JSON → Go
	jsonStr := \`{"id":2,"name":"Gadget","price":29.99,"tags":["tech"]}\`
	var p2 Product
	if err := json.Unmarshal([]byte(jsonStr), &p2); err != nil {
		panic(err)
	}
	fmt.Printf("%+v\n", p2)

	// Streaming encoder/decoder — more efficient for HTTP
	// json.NewEncoder(w).Encode(value)
	// json.NewDecoder(r.Body).Decode(&value)

	// Handling unknown JSON with map
	var raw map[string]interface{}
	json.Unmarshal([]byte(jsonStr), &raw)
	fmt.Println(raw["name"]) // "Gadget"

	// Or use json.RawMessage to defer parsing
	type Envelope struct {
		Type    string          \`json:"type"\`
		Payload json.RawMessage \`json:"payload"\`
	}
}`,
      },
      {
        type: 'code',
        title: 'Table-Driven Tests',
        lang: 'go',
        filename: 'math_test.go',
        code: `package math

import (
	"testing"
)

func Add(a, b int) int { return a + b }
func Divide(a, b float64) (float64, error) {
	if b == 0 {
		return 0, fmt.Errorf("division by zero")
	}
	return a / b, nil
}

func TestAdd(t *testing.T) {
	// Table-driven test — idiomatic Go testing
	tests := []struct {
		name     string
		a, b     int
		expected int
	}{
		{name: "positive numbers", a: 2, b: 3, expected: 5},
		{name: "negative numbers", a: -1, b: -2, expected: -3},
		{name: "zero", a: 0, b: 5, expected: 5},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := Add(tt.a, tt.b)
			if result != tt.expected {
				t.Errorf("Add(%d, %d) = %d, want %d", tt.a, tt.b, result, tt.expected)
			}
		})
	}
}

func TestDivide(t *testing.T) {
	t.Run("valid division", func(t *testing.T) {
		result, err := Divide(10, 2)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if result != 5 {
			t.Errorf("got %v, want 5", result)
		}
	})

	t.Run("division by zero", func(t *testing.T) {
		_, err := Divide(10, 0)
		if err == nil {
			t.Error("expected error, got nil")
		}
	})
}

// Benchmark
func BenchmarkAdd(b *testing.B) {
	for i := 0; i < b.N; i++ {
		Add(1, 2)
	}
}
// Run: go test -bench=. -benchmem`,
      },
      {
        type: 'quiz',
        question: 'What does `fmt.Errorf("operation failed: %w", err)` do differently from `fmt.Errorf("operation failed: %v", err)`?',
        choices: [
          'They are identical — %w and %v format errors the same way',
          '%w wraps the error so errors.Is and errors.As can inspect the original error through the chain; %v just embeds the error string and loses the original',
          '%w causes a panic if err is nil; %v does not',
          '%w formats the error with its full stack trace; %v shows only the message',
        ],
        answer: 1,
        hint: 'Think about what errors.Is(wrappedErr, originalErr) needs to work correctly.',
      },
      {
        type: 'exercise',
        title: 'Build a REST API with Full Error Handling',
        task: `Create a simple in-memory REST API for a todo list:
1. GET /todos — return all todos as JSON
2. POST /todos — create a todo (validate: title required, max 200 chars)
3. PUT /todos/{id} — update todo (validate: title, return 404 if not found)
4. DELETE /todos/{id} — delete (return 404 if not found)
5. Create custom error types: ValidationError, NotFoundError
6. Add a middleware that recovers from panics and returns 500
7. Add a middleware that logs method, path, status code, and duration
8. Write table-driven tests for your validation logic`,
        hint: 'Use a sync.RWMutex to protect your in-memory map. Parse {id} from the URL path using strings.TrimPrefix or a router. The panic recovery middleware needs to use defer + recover.',
      },
    ],
  },
]
