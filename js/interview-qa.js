const INTERVIEW_QA = {
  C: [
    ["Difference between stack and heap allocation?", "Stack is automatic, LIFO, fast, and scoped to function calls; heap is manually managed via malloc/free and persists until freed."],
    ["What does volatile prevent the compiler from doing?", "It stops the compiler from caching a variable in a CPU register, forcing fresh memory reads (essential for hardware registers and ISRs)."],
    ["What is a dangling pointer vs a memory leak?", "A dangling pointer points to freed memory; a memory leak happens when allocated heap memory loses all references without being freed."]
  ],
  Cpp: [
    ["What is RAII in C++?", "Resource Acquisition Is Initialization ties resource lifetime (memory, file handles, locks) to object scope so destructors clean up automatically."],
    ["How does virtual dispatch (vtable) work?", "Classes with virtual functions store a hidden vptr pointing to a vtable of function pointers, resolving overrides at runtime."],
    ["Difference between std::unique_ptr and std::shared_ptr?", "unique_ptr enforces single ownership with zero overhead; shared_ptr uses atomic reference counting for shared ownership."]
  ],
  Rs: [
    ["What are Rust's three ownership rules?", "Each value has one owner; there can only be one owner at a time; when the owner goes out of scope, the value is dropped."],
    ["Difference between &T and &mut T?", "You can have many immutable borrows (&T) simultaneously OR one mutable borrow (&mut T), preventing data races at compile time."],
    ["When do you use Box<T> vs Rc<T> vs Arc<T>?", "Box<T> for single-owner heap allocation, Rc<T> for single-threaded shared ownership, and Arc<T> for thread-safe atomic reference counting."]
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
  Jv: [
    ["Difference between JDK, JRE, and JVM?", "JVM executes bytecode, JRE = JVM + standard libraries to run apps, and JDK = JRE + compiler (javac) and dev tools."],
    ["How does HashMap handle collisions in modern Java?", "Buckets store entries in a linked list and convert to a balanced Red-Black tree once a bucket exceeds 8 nodes (Java 8+)."],
    ["Difference between final, finally, and finalize?", "final restricts inheritance/mutation, finally always executes after try/catch, and finalize (deprecated) ran before GC."]
  ],
  Go: [
    ["How do goroutines differ from OS threads?", "Goroutines start with a tiny ~2KB growable stack multiplexed onto OS threads by Go's M:N runtime scheduler."],
    ["What does 'share memory by communicating' mean?", "Instead of guarding shared variables with mutexes, goroutines pass ownership of data safely over typed channels."],
    ["How are interfaces satisfied in Go?", "Implicitly—any type that implements all methods of an interface satisfies it without an 'implements' keyword."]
  ],
  Sql: [
    ["Difference between INNER JOIN, LEFT JOIN, and FULL JOIN?", "INNER returns matching rows in both tables; LEFT keeps all left rows with NULLs for unmatched right rows; FULL keeps all rows from both."],
    ["How does a B-Tree index speed up queries—and when does it hurt?", "It cuts lookup time from O(n) table scans to O(log n), but slows down INSERT/UPDATE/DELETE because indexes must also be updated."],
    ["Difference between WHERE and HAVING?", "WHERE filters rows before GROUP BY aggregation; HAVING filters grouped results after aggregation."]
  ]
};

function attachInterviewQA() {
  const modal = document.getElementById("deepModal") || document.querySelector("[role='dialog'], .modal");
  if (!modal) return;

  const obs = new MutationObserver(() => {
    if (modal.style.display === "none" || modal.hasAttribute("hidden")) return;
    if (modal.querySelector("#interviewQaBlock")) return;

    const heading = modal.querySelector("h2, h3");
    if (!heading) return;
    const titleText = heading.textContent.trim();

    const matchedKey = Object.keys(INTERVIEW_QA).find(k =>
      titleText === k ||
      titleText.startsWith(k + " ") ||
      titleText.includes("(" + k + ")") ||
      (k === "Py" && /Python/i.test(titleText)) ||
      (k === "Js" && /JavaScript/i.test(titleText)) ||
      (k === "Ts" && /TypeScript/i.test(titleText)) ||
      (k === "Jv" && /\bJava\b/i.test(titleText)) ||
      (k === "Rs" && /\bRust\b/i.test(titleText)) ||
      (k === "Cpp" && /C\+\+/i.test(titleText)) ||
      (k === "Sql" && /\bSQL\b/i.test(titleText)) ||
      (k === "Go" && /\bGo\b/i.test(titleText)) ||
      (k === "C" && /^C\b/.test(titleText))
    );
    if (!matchedKey) return;

    const qaList = INTERVIEW_QA[matchedKey];
    const details = document.createElement("details");
    details.id = "interviewQaBlock";
    details.style.cssText = "margin-top:16px;padding:12px 14px;background:var(--bg);border:1px solid var(--line);border-radius:10px";
    details.innerHTML = `
      <summary style="cursor:pointer;font-size:13px;font-weight:700;color:var(--ink)">
        Top 3 Interview Questions &amp; Crisp Answers
      </summary>
      <div style="margin-top:12px;display:grid;gap:10px;font-size:13px;line-height:1.55">
        ${qaList.map(([q, a], idx) => `
          <div style="padding-top:${idx ? "10px" : "0"};border-top:${idx ? "1px solid var(--line)" : "none"}">
            <div style="font-weight:600;color:var(--ink);margin-bottom:3px">Q${idx + 1}. ${q}</div>
            <div style="color:var(--dim)">${a}</div>
          </div>
        `).join("")}
      </div>
    `;

    const container = modal.querySelector(".modal-body, .d-body") || heading.parentNode;
    container.appendChild(details);
  });

  obs.observe(modal, { childList: true, subtree: true, attributes: true, attributeFilter: ["style", "hidden", "class"] });
}

window.addEventListener("DOMContentLoaded", attachInterviewQA);
