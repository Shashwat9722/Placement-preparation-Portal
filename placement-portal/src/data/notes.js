const notesData = {
  aptitude: [
    {
      title: "Number Systems & Divisibility Rules",
      content:
        "Natural Numbers: 1, 2, 3, … | Whole Numbers: 0, 1, 2, … | Integers: …-2, -1, 0, 1, 2… | Divisibility by 2 → ends in 0,2,4,6,8 | Divisibility by 3 → sum of digits divisible by 3 | Divisibility by 5 → ends in 0 or 5 | Divisibility by 9 → sum of digits divisible by 9 | Divisibility by 11 → (sum of odd-position digits − sum of even-position digits) is 0 or divisible by 11.",
    },
    {
      title: "Percentages & Profit / Loss",
      content:
        "Percentage = (Value / Total) × 100 | Increase a value by x%: multiply by (1 + x/100) | Decrease by x%: multiply by (1 − x/100) | Profit % = (Profit / Cost Price) × 100 | Loss % = (Loss / Cost Price) × 100 | Selling Price = CP × (1 + Profit%/100) or CP × (1 − Loss%/100).",
    },
    {
      title: "Time, Speed & Distance",
      content:
        "Speed = Distance / Time | Average speed over equal distances at speeds x and y = 2xy / (x + y) | Relative speed (same direction) = |x − y| | Relative speed (opposite direction) = x + y | Unit conversion: 1 km/h = 5/18 m/s | To convert m/s to km/h: multiply by 18/5.",
    },
    {
      title: "Time & Work",
      content:
        "If A finishes work in n days → A's 1-day work = 1/n | A and B together: combined 1-day work = 1/a + 1/b | Days together = ab / (a + b) | If A is twice as efficient as B, A takes half the time | Pipes and cisterns follow the same formula (filling = positive, emptying = negative).",
    },
    {
      title: "Ratios, Proportions & Averages",
      content:
        "Ratio a:b = a/b | Cross multiplication: if a/b = c/d then ad = bc | Dividing quantity X in ratio a:b → first part = Xa/(a+b), second = Xb/(a+b) | Average = Sum of all observations / Number of observations | Weighted Average = (Σ weight × value) / Σ weight.",
    },
  ],

  technical: [
    {
      title: "Data Structures Overview",
      content:
        "Array: fixed size, O(1) index access | Linked List: dynamic size, O(n) access, O(1) insert at head | Stack: LIFO — push / pop | Queue: FIFO — enqueue / dequeue | Binary Tree: parent + left/right children | BST: left < root < right, O(log n) search | Graph: vertices + edges, used for networks | Hash Table: key-value, average O(1) access.",
    },
    {
      title: "OOP Concepts",
      content:
        "Encapsulation: bundling data and methods into one unit (class) to hide internal state | Inheritance: child class reuses properties of parent class, promotes code reuse | Polymorphism: same method name behaves differently — overloading (compile-time) and overriding (runtime) | Abstraction: expose only essential features, hide implementation details via abstract classes or interfaces.",
    },
    {
      title: "Sorting Algorithms & Complexity",
      content:
        "Bubble Sort: O(n²) — swaps adjacent elements | Selection Sort: O(n²) — finds minimum, places it | Insertion Sort: O(n²) — good for nearly sorted data | Merge Sort: O(n log n), O(n) space — stable, divide & conquer | Quick Sort: O(n log n) avg, O(n²) worst — pivot based | Heap Sort: O(n log n), O(1) extra space.",
    },
    {
      title: "Database & SQL Fundamentals",
      content:
        "RDBMS stores data in tables with rows and columns | DDL: CREATE, DROP, ALTER | DML: INSERT, UPDATE, DELETE | DQL: SELECT | INNER JOIN — only matching rows | LEFT JOIN — all from left table | RIGHT JOIN — all from right table | FULL OUTER JOIN — all rows from both | Normalization reduces data redundancy (1NF → 2NF → 3NF).",
    },
    {
      title: "Networking & OS Basics",
      content:
        "OSI 7 layers: Physical → Data Link → Network → Transport → Session → Presentation → Application | TCP: reliable, connection-oriented | UDP: fast, connectionless | Common ports: HTTP 80, HTTPS 443, FTP 21, SSH 22 | Process vs Thread: a process has its own memory; threads share memory | Deadlock conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait | CPU scheduling: FCFS, SJF, Round Robin, Priority.",
    },
  ],

  hr: [
    {
      title: "Tell Me About Yourself",
      content:
        "Structure — Present → Past → Future | Present: final year, branch, key skills | Past: projects, achievements, internships | Future: career goals and why you want this role | Keep it 2–3 minutes. Speak confidently. Avoid personal life details. Practice until it sounds natural, not memorised. Tailor it slightly for each company.",
    },
    {
      title: "Why This Company?",
      content:
        "Research before the interview: mission, products, recent news, company culture | Structure: 1) What you know about the company, 2) What excites you specifically, 3) How it aligns with your goals | Example: 'I admire [Company]'s focus on [X]. My project in [Y] aligns well and I see strong growth here.' | Avoid vague answers like 'It is a reputed company.'",
    },
    {
      title: "Strengths & Weaknesses",
      content:
        "Strengths: pick 2–3 relevant to the job, back each with a brief example. Common strengths — problem-solving, adaptability, teamwork, quick learner. | Weaknesses: be honest but strategic. Name a real weakness you are actively improving. Example: 'I used to find public speaking difficult, so I joined my college debate club and have improved significantly.' | Avoid: 'I am a perfectionist' — it sounds insincere.",
    },
    {
      title: "Behavioural Questions — STAR Method",
      content:
        "STAR = Situation, Task, Action, Result | Use for 'Tell me about a time when …' questions | Situation: set the context briefly | Task: your role or the challenge | Action: steps YOU took — use 'I', not 'we' | Result: the outcome, ideally quantified ('reduced errors by 30%') | Prepare at least 5 STAR stories: leadership, conflict, failure, achievement, teamwork.",
    },
    {
      title: "Salary Negotiation & Closing Tips",
      content:
        "Research market salary for the role and city before the interview | Let the interviewer mention salary first if possible | Give a range based on research: 'Based on market data and my skills, I expect between X and Y.' | Consider the total package: base, allowances, growth, work-life balance | Closing questions to ask: 'What does success look like in this role?' or 'What are the growth opportunities?' | Send a thank-you email within 24 hours.",
    },
  ],
};

export default notesData;
