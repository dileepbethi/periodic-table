export const INTERVIEW_QA = {
  Zg: [
    ["How does Zig handle memory allocation without hidden control flow?", "Zig has no hidden allocator—functions that allocate accept an explicit std.mem.Allocator parameter so memory ownership and OOM errors stay visible."],
    ["What is comptime in Zig?", "comptime executes arbitrary Zig code at compile time, replacing C preprocessor macros and C++ templates with normal type-checked code."],
    ["How does Zig's error union (!T) work?", "Functions return ErrorSet!Value, forcing callers to handle errors explicitly with try, catch, or errdefer."]
  ],
  Rs: [
    ["What are Rust's three ownership rules?", "Each value has one owner; there can only be one owner at a time; when the owner goes out of scope, the value is dropped."],
    ["Difference between &T and &mut T?", "You can have many immutable borrows (&T) simultaneously OR one mutable borrow (&mut T), preventing data races at compile time."],
    ["When do you use Box<T> vs Rc<T> vs Arc<T>?", "Box<T> for single-owner heap allocation, Rc<T> for single-threaded shared ownership, and Arc<T> for thread-safe atomic reference counting."]
  ],
  C: [
    ["Difference between stack and heap allocation?", "Stack is automatic, LIFO, fast, and scoped to function calls; heap is manually managed via malloc/free and persists until freed."],
    ["What does volatile prevent the compiler from doing?", "It stops the compiler from caching a variable in a CPU register, forcing fresh memory reads (essential for hardware registers and ISRs)."],
    ["What is a dangling pointer vs a memory leak?", "A dangling pointer points to freed memory; a memory leak happens when allocated heap memory loses all references without being freed."]
  ],
  Cp: [
    ["What is RAII in C++?", "Resource Acquisition Is Initialization ties resource lifetime (memory, file handles, locks) to object scope so destructors clean up automatically."],
    ["How does virtual dispatch (vtable) work?", "Classes with virtual functions store a hidden vptr pointing to a vtable of function pointers, resolving overrides at runtime."],
    ["Difference between std::unique_ptr and std::shared_ptr?", "unique_ptr enforces single ownership with zero overhead; shared_ptr uses atomic reference counting for shared ownership."]
  ],
  As: [
    ["What is the difference between registers and RAM?", "Registers are ultra-fast storage inside the CPU core itself (nanosecond access), whereas RAM is external main memory with higher latency."],
    ["How does the call stack work in Assembly?", "CALL pushes the return address onto the stack and jumps to the function; RET pops that address back into the instruction pointer."],
    ["Difference between RISC and CISC architectures?", "RISC (ARM/RISC-V) uses fixed-length simple instructions and load/store memory access; CISC (x86) supports variable-length complex instructions."]
  ],
  Sw: [
    ["Difference between struct and class in Swift?", "Structs are value types (copied on assignment, stack-friendly), while classes are reference types managed by ARC."],
    ["How does Automatic Reference Counting (ARC) cause retain cycles?", "When two class instances hold strong references to each other, neither reaches zero—solved using weak or unowned references."],
    ["What is optional chaining vs force unwrapping?", "Optional chaining (a?.b) safely returns nil if empty; force unwrapping (a!) crashes at runtime if nil."]
  ],
  Ob: [
    ["How does message passing ([obj method]) differ from C++ function calls?", "Objective-C resolves messages dynamically at runtime via objc_msgSend, allowing messaging nil safely without crashing."],
    ["What is a Category vs a Class Extension?", "Categories add methods to existing classes without subclassing; extensions add private properties/methods inside the main implementation."],
    ["Difference between atomic and nonatomic properties?", "atomic adds locking overhead for thread-safe getter/setter access; nonatomic is faster and standard for UI/main-thread code."]
  ],
  Vl: [
    ["How does V achieve memory safety without a traditional GC by default?", "V uses autofree (compile-time lifetime analysis that inserts free calls) alongside optional GC or arena allocation."],
    ["Why are variables immutable by default in V?", "Requiring explicit 'mut' reduces accidental state mutation and makes concurrent code easier to reason about."],
    ["How does V handle error propagation?", "Functions return Option (?T) or Result (!T), propagated cleanly with 'or { ... }' blocks instead of exceptions."]
  ],
  Od: [
    ["What is Odin's context system?", "Every scope implicitly passes a 'context' struct containing the default allocator, logger, and temp allocator without cluttering signatures."],
    ["How does Odin support Data-Oriented Design?", "Built-in SOA (Structure of Arrays) directives and explicit memory layouts optimize CPU cache locality."],
    ["Difference between Odin's dynamic array and fixed array?", "[N]T is fixed on the stack; [dynamic]T is heap-backed and grows using the context allocator."]
  ],
  Ft: [
    ["Why is Fortran still dominant in HPC and weather/physics simulation?", "Strict non-aliasing pointer rules allow Fortran compilers to auto-vectorize loops into SIMD instructions better than C/C++."],
    ["Difference between row-major and column-major array storage?", "Fortran stores multidimensional arrays column-major (contiguous down columns), matching BLAS/LAPACK math libraries."],
    ["What does INTENT(IN), INTENT(OUT), and INTENT(INOUT) do?", "It declares argument mutability contracts so the compiler catches accidental writes and optimizes register usage."]
  ],
  Cu: [
    ["Explain Grid, Block, and Thread hierarchy in CUDA.", "A kernel launches a Grid of Thread Blocks, and each Block contains Threads that share fast on-chip Shared Memory."],
    ["What is a Warp and warp divergence?", "A warp is 32 threads executing in lockstep (SIMT); if threads take different if/else branches, execution serializes."],
    ["Difference between Global Memory and Shared Memory on a GPU?", "Global memory is large VRAM accessible by all blocks (high latency); Shared memory is tiny on-chip SRAM shared within a block (100x faster)."]
  ],
  Mj: [
    ["How does Mojo combine Python syntax with C++ speed?", "Mojo is a superset of Python that adds static typing (fn), ownership semantics, and direct MLIR/SIMD hardware compilation."],
    ["Difference between def and fn in Mojo?", "def uses dynamic Python-style typing and exceptions; fn enforces strict types, ownership, and zero-overhead compilation."],
    ["What role does MLIR play in Mojo?", "Multi-Level Intermediate Representation lets Mojo target CPUs, GPUs, and AI accelerators directly without external C++/CUDA glue."]
  ],
  Go: [
    ["How do goroutines differ from OS threads?", "Goroutines start with a tiny ~2KB growable stack multiplexed onto OS threads by Go's M:N runtime scheduler."],
    ["What does 'share memory by communicating' mean?", "Instead of guarding shared variables with mutexes, goroutines pass ownership of data safely over typed channels."],
    ["How are interfaces satisfied in Go?", "Implicitly—any type that implements all methods of an interface satisfies it without an 'implements' keyword."]
  ],
  Jv: [
    ["Difference between JDK, JRE, and JVM?", "JVM executes bytecode, JRE = JVM + standard libraries to run apps, and JDK = JRE + compiler (javac) and dev tools."],
    ["How does HashMap handle collisions in modern Java?", "Buckets store entries in a linked list and convert to a balanced Red-Black tree once a bucket exceeds 8 nodes (Java 8+)."],
    ["Difference between final, finally, and finalize?", "final restricts inheritance/mutation, finally always executes after try/catch, and finalize (deprecated) ran before GC."]
  ],
  Cs: [
    ["Difference between value types (struct) and reference types (class) in C#?", "Value types hold data directly (typically stack/inline); reference types store heap object pointers managed by the .NET GC."],
    ["How does async/await work under the hood in C#?", "The compiler transforms async methods into a state machine that yields control back to the caller until the Task completes."],
    ["Difference between IEnumerable<T> and IQueryable<T>?", "IEnumerable filters in memory (LINQ-to-Objects); IQueryable builds an expression tree translated into SQL on the database."]
  ],
  Er: [
    ["Explain Erlang's Actor Model and message passing.", "Lightweight processes share zero memory and communicate strictly by sending asynchronous immutable messages to mailboxes."],
    ["What does 'Let it crash' mean in Erlang/OTP?", "Instead of defensive try/catch everywhere, supervisor trees isolate failing processes and restart them cleanly."],
    ["How does Erlang achieve hot code swapping?", "The BEAM VM can hold two versions of a module simultaneously, migrating live processes to the new code with zero downtime."]
  ],
  Ex: [
    ["How does Elixir run on the BEAM VM?", "Elixir compiles to BEAM bytecode, inheriting Erlang's fault-tolerant actors, preemptive scheduling, and soft real-time GC."],
    ["What is pattern matching and the pipe operator (|>)?", "Pattern matching destructures data in function heads; |> passes the result of one expression as the first argument to the next."],
    ["Difference between a Process and a GenServer?", "A Process is a raw BEAM actor; GenServer is a standardized OTP abstraction for stateful servers, sync calls, and supervision."]
  ],
  Sc: [
    ["Difference between val, var, and lazy val in Scala?", "val is immutable, var is mutable, and lazy val evaluates once on first access and caches the result."],
    ["What is a case class and why is it used?", "An immutable data class with auto-generated equals, hashCode, copy, and pattern-matching extractors."],
    ["Difference between map and flatMap?", "map transforms each element 1-to-1; flatMap transforms each element into a collection/monad and flattens one level."]
  ],
  Kt: [
    ["How does Kotlin prevent NullPointerExceptions at compile time?", "Types are non-nullable by default (String); nullable types (String?) require safe calls (?.), Elvis (?:), or null checks."],
    ["Difference between coroutines and threads?", "Coroutines are suspendable computations multiplexed onto a small thread pool—thousands run concurrently with minimal RAM."],
    ["What is a sealed class vs an enum?", "Enums hold single constant instances; sealed classes restrict subclassing to a closed set where each subclass can hold distinct state."]
  ],
  Cl: [
    ["Why are Clojure data structures persistent and immutable?", "Structural sharing lets 'updates' return a new version in O(log32 n) time while keeping old versions safe for concurrency."],
    ["What does 'Code is Data' (homoiconicity) mean in Clojure?", "Clojure code is written as Lisp lists/maps, allowing macros to transform code using standard data functions."],
    ["Difference between atom, ref, and agent?", "Atoms manage independent synchronous state; refs coordinate multi-value transactions (STM); agents handle asynchronous updates."]
  ],
  Gr: [
    ["How does Groovy integrate with Java?", "Groovy compiles to standard JVM bytecode, interoperates seamlessly with Java classes, and adds optional dynamic typing and closures."],
    ["What are Groovy Closures and delegates?", "Closures are first-class code blocks whose 'delegate' can be rebound—powering clean DSLs like Gradle build scripts."],
    ["Difference between == in Groovy and Java?", "In Groovy, == calls .equals() safely (null-safe), while .is() checks reference identity."]
  ],
  Oc: [
    ["How does Hindley-Milner type inference work in OCaml?", "The compiler deduces exact polymorphic types across functions automatically without manual type annotations."],
    ["What are Algebraic Data Types (variants) and pattern matching?", "Variants model union states (e.g., Some x | None), and the compiler warns if a match expression misses any case."],
    ["What is currying / partial application in OCaml?", "Every multi-argument function takes one argument and returns a function for the rest, making partial application automatic."]
  ],
  Fs: [
    ["What are Discriminated Unions in F#?", "Closed sum types representing distinct domain cases, checked for exhaustiveness by the compiler."],
    ["How do Computation Expressions (like async { }) work?", "They provide clean syntactic sugar for monadic workflows (async, sequences, error pipelines) without nested callbacks."],
    ["Why does F# default to immutability and pipe-forward (|>)?", "Immutable bindings prevent side-effect bugs, while |> enables readable left-to-right data transformation pipelines."]
  ],
  Da: [
    ["How does Dart compile for both development and production?", "Dart uses a JIT compiler with stateful Hot Reload during development, and AOT compiles to native ARM/x64 machine code for release."],
    ["Explain Dart's Isolate concurrency model.", "Isolates have separate memory heaps and communicate via message ports—eliminating shared-memory locks and data races."],
    ["Difference between Future and Stream in Dart?", "A Future resolves to a single asynchronous value; a Stream emits a sequence of asynchronous events over time."]
  ],
  So: [
    ["What is a reentrancy attack and how do you prevent it?", "A malicious fallback contract calls back into a withdrawing function before balance updates—prevented via Checks-Effects-Interactions and ReentrancyGuard."],
    ["Difference between storage, memory, and calldata?", "storage persists on-chain (expensive gas), memory is temporary during execution, and calldata is read-only external input (cheapest)."],
    ["Difference between view and pure functions?", "view reads blockchain state without modifying it; pure neither reads nor modifies blockchain state."]
  ],
  Gl: [
    ["How does Gleam combine static typing with the BEAM VM?", "Gleam brings ML-style static type safety and null-free Result types to Erlang's fault-tolerant BEAM runtime."],
    ["Why does Gleam have no null, exceptions, or loops?", "Explicit Option/Result types eliminate runtime crashes, and recursion/pipelines keep state transformations predictable."],
    ["How does Gleam interoperate with Erlang and Elixir?", "Gleam compiles to Erlang code and can call Erlang/Elixir libraries directly via @external FFI annotations."]
  ],
  Py: [
    ["What is the Python GIL and when does it matter?", "The Global Interpreter Lock allows only one thread to execute Python bytecode at a time—limiting CPU-bound threads (use multiprocessing), though I/O-bound threads still benefit."],
    ["Difference between a list, tuple, and generator?", "Lists are mutable arrays, tuples are immutable sequences, and generators yield items lazily on demand with O(1) memory."],
    ["How do decorators work under the hood?", "A decorator is a higher-order function that takes a function and returns a wrapped function using closures (@wrap syntax)."]
  ],
  Js: [
    ["Explain the Event Loop, microtasks, and macrotasks.", "Call stack runs synchronous code first, then drains all microtasks (Promises/queueMicrotask) before taking the next macrotask (setTimeout/I/O)."],
    ["What is a closure in JavaScript?", "A closure is a function bundled with its lexical scope, allowing inner functions to access outer variables even after the outer function returns."],
    ["Difference between == and ===?", "=== checks both value and type without coercion; == performs implicit type coercion before comparing."]
  ],
  Ts: [
    ["Difference between interface and type alias?", "Both shape objects, but interfaces support declaration merging and extends, while type aliases handle unions, intersections, and mapped types."],
    ["What is unknown vs any?", "any disables type checking completely; unknown forces you to narrow the type safely before using the value."],
    ["How do generics improve type safety?", "Generics parameterize types across functions and classes so input and output types stay linked without losing inference."]
  ],
  Rb: [
    ["Difference between a Block, Proc, and Lambda in Ruby?", "Blocks are syntactic closures passed to methods; Procs are objects that don't check argument count; Lambdas enforce strict arity and return locally."],
    ["Difference between Symbol (:name) and String ('name')?", "Symbols are immutable, interned singletons reused in memory—ideal for hash keys and method identifiers."],
    ["How does Ruby's method lookup path work?", "Ruby searches the object's singleton class, prepended modules, the class itself, included modules (in reverse order), then superclasses."]
  ],
  Ph: [
    ["How does PHP's shared-nothing request lifecycle work?", "Each HTTP request starts with a fresh memory state and cleans up completely when finished—preventing cross-request memory leaks."],
    ["What does OPcache do in modern PHP?", "OPcache stores precompiled script bytecode in shared memory so PHP doesn't parse and compile files on every request."],
    ["Difference between == and === in PHP?", "=== checks value and type strictly; == performs type juggling (e.g., '0' == false)."]
  ],
  Lu: [
    ["How are arrays, dictionaries, and objects represented in Lua?", "Everything uses Lua Tables—hybrid hash-map + array structures customized via metatables."],
    ["What are metatables and __index?", "Metatables override table behavior; __index handles fallback lookups, enabling prototype-style inheritance and OOP."],
    ["Why is Lua popular for embedded scripting (Nginx, Redis, games)?", "The entire Lua VM is ~250KB of portable ANSI C with a clean C stack API and fast startup."]
  ],
  Pe: [
    ["What is context sensitivity (scalar vs list context) in Perl?", "Expressions evaluate differently depending on whether a single value ($x) or a list (@arr) is expected."],
    ["Why are 'use strict;' and 'use warnings;' essential?", "They require lexical variable declaration (my), disallow unsafe symbolic references, and catch silent coercion bugs."],
    ["How do references work in Perl?", "Backslash (\\@arr or \\%hash) creates a scalar pointer, allowing nested multidimensional data structures."]
  ],
  R: [
    ["Why is vectorization faster than for-loops in R?", "Vectorized functions execute compiled C/Fortran loops directly over contiguous arrays, avoiding R interpreter overhead."],
    ["Difference between a data.frame, matrix, and list?", "A matrix holds homogeneous types; a data.frame holds columns of equal length with different types; a list holds arbitrary objects."],
    ["What is Non-Standard Evaluation (NSE) in tidyverse?", "NSE captures unevaluated expressions (like column names in dplyr::filter) so you write unquoted column names directly."]
  ],
  Tc: [
    ["What does 'Everything is a String' (EIAS) mean in Tcl?", "Every value has a canonical string representation while caching internal bytecode/numeric structures (shimmering) for speed."],
    ["How do uplevel and upvar enable custom control structures?", "They let a Tcl procedure inspect or modify variables and execute scripts in the caller's stack frame."],
    ["Why is Tcl heavily used in EDA/VLSI chip design tools?", "Tools like Vivado and Synopsys embed Tcl as a deterministic command shell for automating synthesis and timing constraints."]
  ],
  Ac: [
    ["How did ActionScript 3's AVM2 improve over AVM1?", "AVM2 introduced optional static typing, JIT compilation, and a strict display list API—delivering 10x faster execution."],
    ["Explain event bubbling in ActionScript's DisplayList.", "Events travel through capture, target, and bubbling phases up the parent-child visual container hierarchy."],
    ["How does weak reference event listening prevent leaks?", "Passing useWeakReference=true to addEventListener lets the GC collect listeners when the target object is removed."]
  ],
  Vb: [
    ["How does VB.NET share runtime features with C#?", "Both compile to Common Intermediate Language (CIL) on the .NET CLR, sharing the same garbage collector, LINQ, and async/await engine."],
    ["Why should Option Strict On always be enabled?", "It disables implicit late binding and narrowing conversions, catching type mismatches at compile time."],
    ["Difference between ByVal and ByRef in VB.NET?", "ByVal passes a copy of the variable (or reference pointer); ByRef passes the variable's address so the caller's variable can be reassigned."]
  ],
  Jl: [
    ["How does Julia solve the 'two-language problem'?", "Julia uses JIT compilation via LLVM with type specialization, letting researchers prototype in high-level syntax at C speeds."],
    ["What is Multiple Dispatch in Julia?", "Functions select which compiled method to run based on the runtime types of ALL arguments, not just the first receiver object."],
    ["Why does type stability matter for Julia performance?", "When return types depend deterministically on input types, LLVM eliminates boxing and dynamic dispatch inside hot loops."]
  ],
  Sq: [
    ["Difference between INNER JOIN, LEFT JOIN, and FULL JOIN?", "INNER returns matching rows in both tables; LEFT keeps all left rows with NULLs for unmatched right rows; FULL keeps all rows from both."],
    ["How does a B-Tree index speed up queries—and when does it hurt?", "It cuts lookup time from O(n) table scans to O(log n), but slows down INSERT/UPDATE/DELETE because indexes must also be updated."],
    ["Difference between WHERE and HAVING?", "WHERE filters rows before GROUP BY aggregation; HAVING filters grouped results after aggregation."]
  ],
  Sh: [
    ["Difference between $@ and $* when quoting arguments?", "\"$@\" preserves each argument as a separate word even with spaces; \"$*\" merges all arguments into a single string."],
    ["What does 'set -euo pipefail' do in Bash scripts?", "-e exits on error, -u errors on unset variables, and -o pipefail fails a pipeline if any command in the chain fails."],
    ["Difference between [ ... ] and [[ ... ]] in Bash?", "[[ ... ]] is a Bash keyword supporting regex (=~), pattern matching, and safe unquoted variables without word-splitting."]
  ],
  Ps: [
    ["How does PowerShell's pipeline differ from Bash's text pipeline?", "Bash passes raw text streams requiring grep/awk parsing; PowerShell passes live .NET objects with typed properties and methods."],
    ["What is the Verb-Noun naming convention in PowerShell?", "Cmdlets follow approved pairs (Get-Process, Set-Item) so commands are predictable and discoverable via Get-Command."],
    ["Difference between Where-Object and ForEach-Object?", "Where-Object filters objects matching a condition; ForEach-Object transforms or executes an action on each pipeline object."]
  ],
  Ni: [
    ["What makes Nix builds reproducible?", "Packages are built in isolated sandboxes and stored under cryptographic hashes of all inputs (/nix/store/<hash>-name)."],
    ["How do Nix Flakes improve dependency management?", "Flakes standardize project inputs/outputs and pin exact commit hashes in a flake.lock file."],
    ["How do atomic upgrades and rollbacks work in NixOS?", "Upgrades create a new generation symlink without overwriting old store paths, letting you switch back instantly."]
  ],
  Hc: [
    ["How does HCL model infrastructure declaratively?", "HCL describes the desired end-state resources and dependencies; Terraform/OpenTofu builds a DAG to plan and apply changes."],
    ["Difference between count and for_each in HCL?", "count indexes resources by integer position (fragile when list items shift); for_each keys resources stably by map/set keys."],
    ["Why is remote state locking critical in Terraform/HCL?", "State locking prevents two engineers or CI pipelines from corrupting the state file with concurrent applies."]
  ],
  Ya: [
    ["Why are YAML anchors (&) and aliases (*) useful—and risky?", "They reuse repeated config blocks cleanly, but complex nested anchors can obscure final rendered manifests or cause billion-laughs expansion."],
    ["What is the 'Norway Problem' in YAML 1.1?", "Unquoted strings like NO, ON, or OFF get parsed as booleans (false/true) unless quoted or parsed with YAML 1.2."],
    ["Difference between literal (|) and folded (>) block scalars?", "| preserves newlines exactly (for scripts); > folds single newlines into spaces (for long wrapped paragraphs)."]
  ],
  Lq: [
    ["Why is Liquid safe for user-uploaded templates (like Shopify)?", "Liquid has no arbitrary code execution, file I/O, or reflection—preventing template injection attacks."],
    ["Difference between Liquid objects ({{ }}) and tags ({% %})?", "Objects ({{ product.title }}) output values; tags ({% if %}, {% for %}) control logic and loops."],
    ["How do Liquid filters transform output?", "Filters pipe values left-to-right (e.g., {{ title | downcase | truncate: 20 }}) without mutating underlying data."]
  ],
  Ab: [
    ["Difference between Internal Tables, Work Areas, and Field Symbols?", "Internal tables hold multi-row datasets in memory; work areas copy one row; field symbols (<fs>) act as zero-copy pointers."],
    ["What is Open SQL vs Native SQL in SAP ABAP?", "Open SQL is database-agnostic ABAP syntax translated by the SAP DB interface; Native SQL targets a specific underlying DB (like HANA)."],
    ["How do CDS Views optimize SAP S/4HANA performance?", "Core Data Services push aggregations and joins down to the in-memory SAP HANA database instead of looping in the app layer."]
  ],
  Fo: [
    ["What is Reverse Polish Notation (RPN) and why does Forth use it?", "Operands precede operators (3 4 +), eliminating parentheses and allowing direct execution on a two-stack VM."],
    ["Difference between the Data Stack and Return Stack in Forth?", "The Data Stack holds operands and results; the Return Stack tracks subroutine return addresses and loop counters."],
    ["How does Forth extend its own compiler?", "New 'words' defined with : ... ; immediately become part of the dictionary and can even execute at compile time."]
  ],
  Li: [
    ["What does homoiconicity ('Code is Data') enable in Lisp?", "Because code is structured as nested lists, macros receive ASTs directly and generate new code before evaluation."],
    ["Explain car, cdr, and cons.", "cons constructs a pair; car returns the first element; cdr returns the remainder of the list."],
    ["How does tail-call optimization (TCO) prevent stack overflow?", "When a recursive call is the final action in a function, the compiler reuses the current stack frame instead of allocating a new one."]
  ],
  Pr: [
    ["How do facts, rules, and queries work in Prolog?", "Facts state truths, rules define logical implications (:-), and queries ask the engine to prove goals via pattern matching."],
    ["Explain unification and backtracking in Prolog.", "Unification binds variables to make terms match; if a branch fails, Prolog automatically backtracks to try alternative rules."],
    ["What does the cut operator (!) do?", "Cut commits to all variable bindings made so far in the current rule, pruning unnecessary backtracking branches."]
  ],
  Hs: [
    ["What is lazy evaluation and how can it cause space leaks?", "Expressions aren't evaluated until needed—allowing infinite lists, though unevaluated thunks can pile up in RAM without strictness (!)."],
    ["What is a Monad in Haskell in practical terms?", "A design pattern (via >>= bind) that sequences computations while threading context like failure (Maybe), state, or I/O safely."],
    ["How do Typeclasses differ from OOP interfaces?", "Typeclasses define ad-hoc polymorphism decoupled from data definitions, allowing existing types to implement new behaviors retroactively."]
  ],
  Ag: [
    ["What are Dependent Types in Agda?", "Types that depend on values (e.g., Vec A n encodes list length n in its type), catching out-of-bounds bugs at compile time."],
    ["What does the Curry-Howard Correspondence mean in Agda?", "Types correspond to logical propositions, and a well-typed terminating program is a formal mathematical proof."],
    ["Why must Agda functions pass a termination checker?", "Non-terminating loops could prove false propositions, breaking logical soundness."]
  ],
  Id: [
    ["How does Idris 2 use Quantitative Type Theory (QTT)?", "Every variable has a usage multiplicity (0 = erased at runtime, 1 = linear/used once, unrestricted), enabling safe resource protocols."],
    ["Difference between Idris and Haskell?", "Idris has full dependent types where types and values share the same language, and evaluates eagerly by default."],
    ["How does type-driven development work in Idris?", "You write the type signature first, insert holes (?rhs), and let the compiler refine valid implementations interactively."]
  ],
  Le: [
    ["How is Lean 4 both a programming language and a theorem prover?", "Lean 4 compiles functional code to efficient C while verifying mathematical proofs against a tiny trusted kernel."],
    ["What are Tactics in Lean?", "Metaprograms (like simp, rw, omega) that interactively construct formal proof terms step by step."],
    ["Why has Lean 4 gained adoption in AI & formal math?", "Mathlib provides a massive formalized library, and machine-checked proofs eliminate LLM mathematical hallucinations."]
  ],
  Ma: [
    ["Why is MATLAB optimized for matrix operations?", "MATLAB stores matrices in contiguous double-precision arrays backed by multithreaded BLAS/LAPACK routines."],
    ["Difference between * and .* in MATLAB?", "* performs true linear-algebra matrix multiplication; .* performs element-wise multiplication."],
    ["How does Simulink connect with MATLAB?", "Simulink models dynamic control/power systems visually using block diagrams while reading/writing parameters from the MATLAB workspace."]
  ],
  Wf: [
    ["What is symbolic computation in Wolfram Language?", "Expressions stay in exact algebraic form (e.g., symbolic integrals) rather than approximating to floating-point numbers unless requested."],
    ["How does rule-based pattern matching work?", "Everything is a symbolic expression Head[args], transformed via rewrite rules (lhs :> rhs)."],
    ["What is the Wolfram Knowledgebase integration?", "Built-in curated entities (physics constants, geography, chemistry) are first-class computable objects in code."]
  ],
  Ap: [
    ["What is rank polymorphism in APL?", "Scalar operations automatically extend across vectors, matrices, and higher-rank tensors without explicit loops."],
    ["Why does APL evaluate right-to-left without operator precedence?", "Uniform right-to-left evaluation makes composing chains of array glyphs predictable without memorizing precedence tables."],
    ["How do reduction (/) and scan (\\) work?", "+/ sums an array by inserting + between elements; +\\ returns all running cumulative totals."]
  ],
  Jx: [
    ["What are forks and hooks (tacit programming) in J?", "Tacit functions compose verbs without naming arguments—e.g., (+/ % #) computes the mean (sum divided by count)."],
    ["How does J represent APL's glyph system using ASCII?", "J replaces special Unicode glyphs with 1- or 2-character ASCII digraphs, making it easy to type on any keyboard."],
    ["What is verb rank in J?", "Verb rank controls which sub-arrays (atoms, rows, tables) an operation applies to, eliminating nested loops."]
  ],
  Bf: [
    ["How does Brainfuck's Turing-complete machine work?", "It operates on a 30,000-byte array with a movable data pointer and just 8 single-character commands (> < + - . , [ ])."],
    ["How do [ and ] implement loops?", "[ jumps past matching ] if the current cell is 0; ] jumps back to matching [ if the current cell is non-zero."],
    ["Why is Brainfuck used in compiler engineering?", "Its tiny specification makes it a classic benchmark for testing LLVM JIT optimizers and interpreter speed."]
  ],
  Wg: [
    ["How does WGSL protect against out-of-bounds GPU memory access?", "WebGPU/WGSL enforces bounds clamping or traps on array/buffer indexing so web shaders cannot read arbitrary VRAM."],
    ["Difference between vertex, fragment, and compute shaders in WGSL?", "Vertex shaders transform 3D geometry, fragment shaders color pixels, and compute shaders run general-purpose parallel math (@compute)."],
    ["What are workgroups and @builtin(global_invocation_id)?", "Compute shaders dispatch 3D grids of workgroups; global_invocation_id uniquely identifies each thread across the dispatch."]
  ],
  Va: [
    ["How does Verilog model hardware concurrency vs sequential C?", "Hardware blocks (always @(posedge clk)) execute concurrently every clock edge, whereas C executes sequentially."],
    ["Difference between blocking (=) and non-blocking (<=) assignments?", "Use <= in sequential clocked blocks so flip-flops update simultaneously; use = in combinational blocks."],
    ["Difference between wire and reg / logic?", "wire represents continuous physical connections; reg/logic holds state across procedural blocks (synthesizing to flip-flops or combinational logic)."]
  ],
  Vh: [
    ["Difference between concurrent signal assignment and a process block?", "Statements outside a process run concurrently in hardware; statements inside a process execute sequentially on sensitivity list changes."],
    ["Why is VHDL strongly typed compared to Verilog?", "VHDL forbids mixing bit widths or signed/unsigned types implicitly, catching bus-mismatch bugs before synthesis."],
    ["Difference between signal and variable in VHDL?", "Signals schedule updates at the end of a simulation delta cycle (modeling wires/registers); variables update immediately inside a process."]
  ],
  Wa: [
    ["How does WebAssembly achieve near-native speed in the browser?", "Wasm compiles to a compact binary stack-machine format decoded and JIT/AOT-compiled directly to native machine code without JS parsing overhead."],
    ["How does WebAssembly's Linear Memory model ensure sandboxing?", "Each Wasm module accesses only its own bounds-checked contiguous ArrayBuffer, preventing arbitrary host memory reads or writes."],
    ["When should you choose WebAssembly over plain JavaScript?", "For CPU-intensive workloads like video/audio codecs, CAD/3D engines, cryptography, and porting existing C/C++/Rust libraries to the web."]
  ],
  Fl: [
    ["Why is Futhark strictly purely functional with no recursion?", "Banning side effects and recursion lets the compiler analyze all nested array parallelism statically and compile directly to fused OpenCL/CUDA GPU kernels."],
    ["What is SOAC (Second-Order Array Combinator) fusion?", "Futhark fuses chained map, reduce, and scan operations into single GPU kernels, eliminating intermediate global-memory allocations."],
    ["How do uniqueness types allow in-place updates in Futhark?", "A unique array type (*[]t) guarantees no other references exist, letting the compiler mutate memory in place safely without breaking purity."]
  ],
  Tf: [
    ["Difference between count and for_each in Terraform HCL?", "count indexes resources by integer list position (fragile when items shift); for_each keys resources stably by map/set keys."],
    ["Why is remote state locking critical in Terraform?", "State locking (e.g., S3 + DynamoDB or Terraform Cloud) prevents concurrent applies from corrupting infrastructure state."],
    ["Difference between terraform plan, apply, and import?", "plan previews DAG diff changes, apply executes them, and import brings existing cloud resources under Terraform state management."]
  ],
  Cy: [
    ["How does Cypher's ASCII-art pattern matching work?", "Nodes are written in parentheses (u:User) and relationships in brackets -[:FOLLOWS]->, mirroring graph topology directly in queries."],
    ["Difference between MATCH and MERGE in Cypher?", "MATCH finds existing patterns (returning nothing if absent); MERGE finds a pattern or creates it atomically if it does not exist."],
    ["Why are graph traversals faster than SQL JOINs for deep relationships?", "Graph databases use index-free adjacency—each node stores direct pointers to neighbors, making multi-hop traversal O(degree) rather than O(log N) index lookups."]
  ],
  Aw: [
    ["Explain Awk's pattern-action execution model and BEGIN/END blocks.", "Awk reads input line-by-line, running matching 'pattern { action }' rules on each record; BEGIN runs before input and END runs after EOF."],
    ["How do FS, OFS, RS, and NR control Awk text processing?", "FS/OFS set input/output field delimiters, RS sets the record separator, and NR tracks the current line/record number."],
    ["How do associative arrays work in Awk?", "All Awk arrays are hash maps keyed by strings (e.g., count[$1]++), making log aggregation one-liners effortless."]
  ],
  Cb: [
    ["Explain the four divisions of a COBOL program.", "IDENTIFICATION (program metadata), ENVIRONMENT (files/hardware), DATA (record layouts/PIC clauses), and PROCEDURE (executable business logic)."],
    ["Why does COBOL use COMP-3 (packed decimal) instead of floating-point?", "Packed decimal stores two digits per byte in exact base-10, preventing binary floating-point rounding errors in banking/finance."],
    ["What does a PIC (Picture) clause define?", "PIC specifies exact field storage width and data type—e.g., PIC 9(5)V99 defines a 7-digit numeric value with 2 implied decimal places."]
  ],
  Pg: [
    ["How do facts, rules, and queries work in Prolog?", "Facts declare truths, rules state logical implications (:-), and queries ask the inference engine to prove goals via pattern matching."],
    ["Explain unification and backtracking in Prolog.", "Unification binds variables to make terms match; if a subgoal fails, Prolog automatically backtracks to explore alternative rules."],
    ["What does the cut operator (!) do?", "Cut commits to all variable bindings made so far in the current rule, pruning unnecessary backtracking branches."]
  ],
  Sm: [
    ["What does 'Everything is an Object' mean in Smalltalk?", "Numbers, classes, blocks, and even control structures (ifTrue:ifFalse:) are objects that execute via message passing."],
    ["Difference between unary, binary, and keyword messages?", "Unary takes no args (arr size), binary uses symbols (3 + 4), and keyword messages use colons (arr at: 1 put: 'x')."],
    ["How does Smalltalk's live image-based environment work?", "Code, live objects, and IDE state persist inside a single memory snapshot (.image), allowing live inspection and hot editing while running."]
  ],
  Ch: [
    ["How does Chef's declarative Resource & Recipe model ensure idempotency?", "Each resource (package, template, service) tests current node state first and converges it only if it differs from the desired state."],
    ["Difference between Cookbooks, Recipes, and Roles/Environments?", "Recipes define ordered resources, Cookbooks package recipes with templates/attributes, and Environments pin cookbook versions across dev/prod."],
    ["What is Ohai in Chef?", "Ohai automatically profiles each node at the start of a chef-client run (OS, IP, CPU, RAM) and exposes those facts as node attributes."]
  ],
  Ml: [
    ["Why is MATLAB optimized for matrix operations?", "MATLAB stores matrices in contiguous double-precision arrays backed by multithreaded BLAS/LAPACK routines."],
    ["Difference between * and .* in MATLAB?", "* performs true linear-algebra matrix multiplication; .* performs element-wise multiplication."],
    ["How does Simulink connect with MATLAB?", "Simulink models dynamic control and power systems visually using block diagrams while reading/writing parameters from the MATLAB workspace."]
  ],
  Vg: [
    ["How does Verilog model hardware concurrency vs sequential C?", "Hardware blocks (always @(posedge clk)) execute concurrently every clock edge, whereas C executes sequentially."],
    ["Difference between blocking (=) and non-blocking (<=) assignments?", "Use <= in sequential clocked blocks so flip-flops update simultaneously; use = in combinational blocks to avoid race conditions."],
    ["Difference between wire and reg / logic?", "wire represents continuous physical connections; reg/logic holds state across procedural blocks (synthesizing to flip-flops or combinational logic)."]
  ],
  Lv: [
    ["Explain LabVIEW's Dataflow programming paradigm.", "A node executes only when ALL of its input wires receive data, enabling automatic parallel execution without manual threads."],
    ["Difference between Front Panel and Block Diagram in a VI?", "The Front Panel is the interactive operator UI (controls & indicators), while the Block Diagram holds the graphical G wiring logic."],
    ["Difference between Local Variables, Property Nodes, and Wires?", "Wires pass data cleanly by dataflow; Local Variables read/write front-panel controls directly (risking race conditions if overused)."]
  ],
  Ld: [
    ["How does a PLC scan cycle execute Ladder Logic?", "Every scan reads physical inputs into an input image table, solves rungs top-to-bottom/left-to-right, and updates physical outputs."],
    ["Difference between Normally Open (NO), Normally Closed (NC), and OTE coils?", "NO passes power when its bit is 1, NC passes power when its bit is 0, and OTE energizes an output bit when the rung evaluates true."],
    ["How does a Seal-In (latching) rung work for motor start/stop?", "An auxiliary contact of the motor coil is wired in parallel with the momentary Start button, keeping the coil energized until the NC Stop button breaks power."]
  ],
  Gc: [
    ["Difference between G90 (Absolute) and G91 (Incremental) positioning?", "G90 moves to exact coordinates relative to the work zero (G54); G91 moves by a relative distance from the current tool position."],
    ["Difference between G00, G01, and G02/G03 motion commands?", "G00 is rapid non-cutting positioning, G01 is linear feed-rate cutting, and G02/G03 cut clockwise/counter-clockwise circular arcs."],
    ["What is the difference between G-codes and M-codes?", "G-codes control geometry and tool motion paths, while M-codes control auxiliary machine functions (spindle on/off M03/M05, coolant M08, program end M30)."]
  ],
  Al: [
    ["How does AutoLISP manipulate AutoCAD entities programmatically?", "Entities are stored in the drawing database as association lists of DXF group codes (e.g., 0=type, 8=layer, 10=start point), modified via entget and entmod."],
    ["What is a selection set (ssget) in AutoLISP?", "ssget queries drawing objects by filter criteria (layer, entity type, window) so scripts can batch-edit hundreds of CAD objects in milliseconds."],
    ["How do you expose an AutoLISP function as a native AutoCAD command?", "Prefixing the function name with c: (e.g., (defun c:mycmd () ...)) registers MYCMD directly at the AutoCAD command prompt."]
  ],
  Ju: [
    ["How does Julia solve the 'two-language problem'?", "Julia uses JIT compilation via LLVM with type specialization, letting researchers prototype in high-level syntax at C speeds."],
    ["What is Multiple Dispatch in Julia?", "Functions select which compiled method to run based on the runtime types of ALL arguments, not just the first receiver object."],
    ["Why does type stability matter for Julia performance?", "When return types depend deterministically on input types, LLVM eliminates boxing and dynamic dispatch inside hot loops."]
  ]
};

