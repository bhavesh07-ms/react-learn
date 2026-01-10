import { useState } from 'react';

/**
 * KEY REACT CONCEPTS & INTERVIEW QUESTIONS
 * 
 * 1. Why is React fast?
 * 2. What happens when state changes?
 * 3. Why can't we modify props?
 * 4. What is reconciliation?
 */

export function InterviewQuestionsExample() {
  const [activeQuestion, setActiveQuestion] = useState(0);

  const questions = [
    { id: 0, title: '❓ Why is React Fast?', component: WhyReactFast },
    { id: 1, title: '❓ What Happens When State Changes?', component: StateChanges },
    { id: 2, title: '❓ Why Can\'t We Modify Props?', component: WhyNoModifyProps },
    { id: 3, title: '❓ What is Reconciliation?', component: Reconciliation },
  ];

  const ActiveComponent = questions[activeQuestion].component;

  return (
    <div style={styles.container}>
      <h2>React Interview Questions</h2>
      <p style={styles.subtitle}>
        💡 These questions check if you understand HOW React works, not just syntax
      </p>

      <div style={styles.navbar}>
        {questions.map((q) => (
          <button
            key={q.id}
            onClick={() => setActiveQuestion(q.id)}
            style={{
              ...styles.navButton,
              backgroundColor: activeQuestion === q.id ? '#007bff' : '#f0f0f0',
              color: activeQuestion === q.id ? 'white' : 'black',
            }}
          >
            {q.title}
          </button>
        ))}
      </div>

      <div style={styles.content}>
        <ActiveComponent />
      </div>
    </div>
  );
}

// ============================================================
// QUESTION 1: Why is React Fast?
// ============================================================

function WhyReactFast() {
  return (
    <div style={styles.section}>
      <h3>⚡ Why is React Fast?</h3>

      <div style={styles.box}>
        <h4>The Short Answer</h4>
        <p>
          React is fast because it uses the <strong>Virtual DOM</strong> and <strong>efficient diffing</strong> 
          to minimize real DOM updates. Updating the real DOM is expensive; React batches updates and 
          only changes what's necessary.
        </p>
      </div>

      <div style={styles.box}>
        <h4>1️⃣ Virtual DOM (in-memory representation)</h4>
        <pre style={styles.code}>
{`// Regular DOM manipulation (SLOW)
document.getElementById('counter').innerText = '5';
document.getElementById('counter').style.color = 'red';
// Browser must:
// 1. Update DOM
// 2. Recalculate layout
// 3. Repaint screen
// = Multiple expensive operations

// Virtual DOM (FAST)
// React creates JS representation of DOM
const oldVDOM = { type: 'div', count: 4, color: 'black' };
const newVDOM = { type: 'div', count: 5, color: 'red' };
// Just JavaScript objects - VERY FAST!
`}
        </pre>
      </div>

      <div style={styles.box}>
        <h4>2️⃣ Diffing Algorithm</h4>
        <pre style={styles.code}>
{`// Example: List of 1000 items, only 1 changed

// Without Virtual DOM:
// Update all 1000 items? 1000 DOM updates = SLOW
document.getElementById('item-500').innerText = 'New Name';
// Browser recalculates all styles

// With React Virtual DOM:
// 1. Create new Virtual DOM (fast JS objects)
// 2. Compare old vs new (find only item-500 changed)
// 3. Update only item-500 in Real DOM (1 update = FAST)
`}
        </pre>
      </div>

      <div style={styles.box}>
        <h4>3️⃣ Batch Updates</h4>
        <BatchUpdateExample />
      </div>

      <div style={styles.box}>
        <h4>⏱️ Performance Comparison</h4>
        <PerformanceComparison />
      </div>

      <div style={styles.tip}>
        <h4>💡 What Makes React Fast</h4>
        <ul style={styles.list}>
          <li>Virtual DOM = JavaScript objects (in-memory, very fast)</li>
          <li>Diffing = Only changed elements identified</li>
          <li>Batch updates = Multiple changes = 1 DOM update</li>
          <li>Efficient rendering = Only re-render changed subtrees</li>
          <li>Keys in lists = React knows which items are which</li>
        </ul>
      </div>
    </div>
  );
}

function BatchUpdateExample() {
  const [count, setCount] = useState(0);

  const handleMultipleUpdates = () => {
    // In React, these 3 updates batch into 1 re-render
    setCount(count + 1);
    setCount(count + 2);
    setCount(count + 3);
    // React combines these into single re-render!
  };

  return (
    <div style={styles.example}>
      <p>Try clicking - count increments by 6, but React only re-renders ONCE</p>
      <p>Current count: {count}</p>
      <button onClick={handleMultipleUpdates} style={styles.button}>
        Triple Increment (Auto-Batched)
      </button>
      <pre style={styles.code}>
{`// 3 state updates
setCount(count + 1);
setCount(count + 2);
setCount(count + 3);

// React batches these!
// Result: 1 re-render instead of 3
// Virtual DOM created once
// Diffed once
// Real DOM updated once
`}
      </pre>
    </div>
  );
}

function PerformanceComparison() {
  return (
    <div style={styles.performance}>
      <div style={styles.perfItem}>
        <h5>❌ jQuery / Vanilla JS</h5>
        <div style={styles.timeline}>
          <div style={{ ...styles.timelineItem, width: '30%' }}>Update 1</div>
          <div style={{ ...styles.timelineItem, width: '30%' }}>Update 2</div>
          <div style={{ ...styles.timelineItem, width: '30%' }}>Update 3</div>
        </div>
        <p style={styles.perfNote}>3 DOM updates = 3 reflows = SLOW</p>
      </div>

      <div style={styles.perfItem}>
        <h5>✅ React Virtual DOM</h5>
        <div style={styles.timeline}>
          <div style={{ ...styles.timelineItem, width: '100%', backgroundColor: '#00aa00' }}>
            Update 1 + 2 + 3 (Batched)
          </div>
        </div>
        <p style={styles.perfNote}>1 DOM update = 1 reflow = FAST</p>
      </div>
    </div>
  );
}

// ============================================================
// QUESTION 2: What Happens When State Changes?
// ============================================================

function StateChanges() {
  const [counter, setCounter] = useState(0);

  const handleClick = () => {
    console.log('Before:', counter);
    setCounter(counter + 1);
    // State updated asynchronously!
    console.log('After (still old):', counter);
  };

  return (
    <div style={styles.section}>
      <h3>🔄 What Happens When State Changes?</h3>

      <div style={styles.box}>
        <h4>The Complete Flow</h4>
        <pre style={styles.code}>
{`setCount(5)
  ↓
React queues state update
  ↓
Component function runs again with new state
  ↓
New Virtual DOM created
  ↓
React diffs old VDOM vs new VDOM
  ↓
Only changed elements identified
  ↓
Real DOM updated (minimal changes)
  ↓
Browser paints updated elements
  ↓
Screen updated!
`}
        </pre>
      </div>

      <div style={styles.box}>
        <h4>Step-by-Step Example</h4>
        <StepByStepExample />
      </div>

      <div style={styles.box}>
        <h4>Live Example: See it Happen</h4>
        <div style={styles.example}>
          <p>Counter: <strong>{counter}</strong></p>
          <button onClick={handleClick} style={styles.button}>
            Increment
          </button>
          <pre style={styles.code}>
{`function Counter() {
  const [counter, setCounter] = useState(0);

  const handleClick = () => {
    setCounter(counter + 1);
    // ⚠️ This logs OLD value!
    // console.log(counter); // Still 0
  };

  return <p>{counter}</p>;
}

// What happens internally:
// 1. Click button
// 2. setCounter(1) called
// 3. React schedules re-render
// 4. Function runs again
// 5. counter = 1 NOW (new state)
// 6. JSX evaluated: <p>1</p>
// 7. Virtual DOM has count: 1
// 8. Diff: old count: 0 → new count: 1
// 9. Update DOM text to "1"
// 10. Screen shows "1"
`}
          </pre>
        </div>
      </div>

      <div style={styles.tip}>
        <h4>⚠️ Important: State Updates are Asynchronous</h4>
        <pre style={styles.code}>
{`const [count, setCount] = useState(0);

const handleClick = () => {
  setCount(1);
  console.log(count);  // Logs 0 (still old state!)
  
  // New state available in next render
  // or in useEffect
};
`}
        </pre>
      </div>
    </div>
  );
}

function StepByStepExample() {
  const [steps, setSteps] = useState(0);

  const showStep = (stepNum: number) => {
    setSteps(stepNum);
  };

  const stepDescriptions = [
    { num: 0, title: 'Initial State', desc: 'count = 0, Component rendered' },
    { num: 1, title: 'Click Button', desc: 'setCount(1) called' },
    { num: 2, title: 'State Updated', desc: 'React queues the update' },
    { num: 3, title: 'Re-render', desc: 'Component function runs, count = 1 now' },
    { num: 4, title: 'New Virtual DOM', desc: 'JSX evaluated: <p>{1}</p>' },
    { num: 5, title: 'Diffing', desc: 'Compare old VDOM (count: 0) vs new VDOM (count: 1)' },
    { num: 6, title: 'DOM Update', desc: 'Update only the text content' },
    { num: 7, title: 'Paint', desc: 'Browser re-paints the element' },
    { num: 8, title: 'Done!', desc: 'Screen shows count = 1' },
  ];

  return (
    <div style={styles.example}>
      <div style={styles.stepButtons}>
        {stepDescriptions.map((step) => (
          <button
            key={step.num}
            onClick={() => showStep(step.num)}
            style={{
              ...styles.stepButton,
              backgroundColor: steps === step.num ? '#007bff' : '#f0f0f0',
              color: steps === step.num ? 'white' : 'black',
            }}
          >
            Step {step.num}
          </button>
        ))}
      </div>

      <div style={styles.stepDisplay}>
        <h4>{stepDescriptions[steps].title}</h4>
        <p>{stepDescriptions[steps].desc}</p>
      </div>
    </div>
  );
}

// ============================================================
// QUESTION 3: Why Can't We Modify Props?
// ============================================================

function WhyNoModifyProps() {
  return (
    <div style={styles.section}>
      <h3>🚫 Why Can't We Modify Props?</h3>

      <div style={styles.box}>
        <h4>❌ Wrong: Modifying Props</h4>
        <pre style={styles.code}>
{`function Child({ name }) {
  // ❌ NEVER DO THIS:
  name = 'NewName';           // WRONG!
  name.property = 'value';    // WRONG!
  
  // These don't work because:
  // 1. Props are read-only
  // 2. Changes won't cause re-render
  // 3. Breaks React's data flow
  
  return <p>{name}</p>;
}
`}
        </pre>
      </div>

      <div style={styles.box}>
        <h4>✅ Right: Parent Updates Props</h4>
        <pre style={styles.code}>
{`function Parent() {
  const [name, setName] = useState('John');

  return (
    <>
      {/* Parent owns the data */}
      <input 
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {/* Parent passes new value as prop */}
      <Child name={name} />
    </>
  );
}

function Child({ name }) {
  // ✅ Child reads props (read-only)
  return <p>{name}</p>;
}
`}
        </pre>
      </div>

      <div style={styles.box}>
        <h4>🎯 Why This Rule Exists</h4>

        <div style={styles.reason}>
          <h5>1️⃣ Single Source of Truth</h5>
          <p>
            Only ONE component should own and manage each piece of data. 
            If both parent and child could modify it, it's unclear who owns it.
          </p>
        </div>

        <div style={styles.reason}>
          <h5>2️⃣ Predictable Data Flow</h5>
          <p>
            Data flows one way: Parent → Child. Child can't sneak in changes. 
            Easy to track where data changes happen.
          </p>
        </div>

        <div style={styles.reason}>
          <h5>3️⃣ Easy Debugging</h5>
          <p>
            If data is wrong, you know exactly where to look - the parent component. 
            Not scattered across many components.
          </p>
        </div>

        <div style={styles.reason}>
          <h5>4️⃣ React Philosophy</h5>
          <p>
            React is based on the idea that UI is a pure function of props and state. 
            Props shouldn't change unexpectedly.
          </p>
        </div>
      </div>

      <div style={styles.box}>
        <h4>💬 Communication Pattern</h4>
        <pre style={styles.code}>
{`// Child needs to update parent's data?
// Use a CALLBACK FUNCTION

function Parent() {
  const [count, setCount] = useState(0);

  return (
    // Pass state AND callback
    <Child 
      count={count}
      onIncrement={() => setCount(count + 1)}
    />
  );
}

function Child({ count, onIncrement }) {
  return (
    <>
      <p>{count}</p>
      {/* Call callback, don't modify prop */}
      <button onClick={onIncrement}>+</button>
    </>
  );
}
`}
        </pre>
      </div>

      <div style={styles.tip}>
        <h4>📌 Key Principle</h4>
        <p>
          <strong>Props are inputs. State is the owner.</strong>
        </p>
        <ul style={styles.list}>
          <li>Props: Component receives data (read-only)</li>
          <li>State: Component owns data (can change)</li>
          <li>Callbacks: Child asks parent to change state</li>
        </ul>
      </div>
    </div>
  );
}

// ============================================================
// QUESTION 4: What is Reconciliation?
// ============================================================

function Reconciliation() {
  return (
    <div style={styles.section}>
      <h3>🔄 What is Reconciliation?</h3>

      <div style={styles.box}>
        <h4>Definition</h4>
        <p>
          <strong>Reconciliation</strong> is React's algorithm for determining which parts 
          of the Virtual DOM changed and need to update in the Real DOM.
        </p>
      </div>

      <div style={styles.box}>
        <h4>The Process</h4>
        <pre style={styles.code}>
{`Old Virtual DOM        New Virtual DOM
┌─────────┐           ┌─────────┐
│ div     │           │ div     │
├─────────┤ Compare   ├─────────┤
│ p       │ ------→   │ p       │ (same)
│ button  │           │ span    │ (changed!)
└─────────┘           └─────────┘

React's Decision:
✅ Keep: div (no change)
✅ Keep: p (no change)
❌ Remove: button
✅ Add: span

Real DOM Update:
Only change button→span, don't touch div or p!
`}
        </pre>
      </div>

      <div style={styles.box}>
        <h4>Reconciliation Rules</h4>

        <div style={styles.rule}>
          <h5>Rule 1: Elements of Different Types</h5>
          <pre style={styles.code}>
{`// Old:     <div />
// New:     <span />

// Result: Remove div, add span
// Everything inside both is destroyed/recreated
`}
          </pre>
        </div>

        <div style={styles.rule}>
          <h5>Rule 2: Same Element Type, Different Props</h5>
          <pre style={styles.code}>
{`// Old:     <div className="old" />
// New:     <div className="new" />

// Result: Update only className prop
// Element itself stays the same
`}
          </pre>
        </div>

        <div style={styles.rule}>
          <h5>Rule 3: Lists with Keys</h5>
          <ReconciliationListExample />
        </div>
      </div>

      <div style={styles.box}>
        <h4>⚠️ Common Mistake: Missing Keys</h4>
        <pre style={styles.code}>
{`// ❌ WITHOUT KEYS - React confused about which is which
<ul>
  {items.map((item) => (
    <li>{item.name}</li>  // No key!
  ))}
</ul>

// Old: [Alice, Bob, Charlie]
// New: [Alice, Charlie, David]

// React thinks:
// Position 0: Alice → Alice (no change) ✓
// Position 1: Bob → Charlie (update text) ✗ WRONG!
// Position 2: Charlie → David (update text) ✗ WRONG!

// Real intention: Bob removed, David added
// But React doesn't know!


// ✅ WITH KEYS - React knows exactly which is which
<ul>
  {items.map((item) => (
    <li key={item.id}>{item.name}</li>
  ))}
</ul>

// Old: [Alice(1), Bob(2), Charlie(3)]
// New: [Alice(1), Charlie(3), David(4)]

// React thinks:
// Key 1: Alice → Alice (no change) ✓
// Key 2: Bob → GONE (remove) ✓
// Key 3: Charlie → Charlie (no change) ✓
// Key 4: David → NEW (add) ✓

// PERFECT! Exactly what we want!
`}
        </pre>
      </div>

      <div style={styles.tip}>
        <h4>💡 Key Insights</h4>
        <ul style={styles.list}>
          <li><strong>Reconciliation</strong> = Diffing old vs new Virtual DOM</li>
          <li><strong>React compares</strong> element by element</li>
          <li><strong>For lists</strong>, always use stable keys (not index!)</li>
          <li><strong>Keys tell React</strong> which items are same across renders</li>
          <li><strong>Without keys</strong>, React can get confused about list items</li>
        </ul>
      </div>

      <div style={styles.warning}>
        <h4>⚠️ Don't Use Index as Key!</h4>
        <pre style={styles.code}>
{`// ❌ BAD - Using index as key
{items.map((item, index) => (
  <li key={index}>{item.name}</li>
))}

// Problem: If list reorders, index doesn't match!
// Old: [key=0: Alice, key=1: Bob]
// New: [key=0: Bob, key=1: Alice] (reordered)
// React thinks: Item 0 is Alice→Bob, Item 1 is Bob→Alice
// Component state/input values get mixed up!


// ✅ GOOD - Using unique ID
{items.map((item) => (
  <li key={item.id}>{item.name}</li>
))}

// ID stays with the item even if list reorders
// React correctly identifies the same item
`}
        </pre>
      </div>
    </div>
  );
}

function ReconciliationListExample() {
  const [items, setItems] = useState([
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Charlie' },
  ]);

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const addItem = () => {
    const newId = Math.max(...items.map(i => i.id), 0) + 1;
    setItems([...items, { id: newId, name: `Person ${newId}` }]);
  };

  return (
    <div style={styles.example}>
      <p>
        When you remove an item, React's reconciliation figures out exactly which 
        list item to remove based on the key (id), not position!
      </p>
      <ul style={styles.list}>
        {items.map((item) => (
          <li key={item.id} style={styles.listItem}>
            {item.name}
            {' '}
            <button 
              onClick={() => removeItem(item.id)}
              style={{ fontSize: '12px' }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <button onClick={addItem} style={styles.button}>
        Add Person
      </button>
    </div>
  );
}

// ============================================================
// STYLES
// ============================================================

const styles = {
  container: { padding: '20px', maxWidth: '1000px', margin: '20px auto' },
  subtitle: { color: '#666', fontStyle: 'italic', marginBottom: '20px' },
  navbar: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    flexWrap: 'wrap' as const,
  },
  navButton: {
    padding: '10px 15px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  content: { padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '4px' },
  section: { marginBottom: '30px' },
  box: { padding: '15px', backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '15px' },
  code: { fontFamily: 'monospace', fontSize: '12px', backgroundColor: '#f5f5f5', padding: '10px', overflow: 'auto', borderRadius: '4px', lineHeight: '1.5' },
  example: { padding: '15px', backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '4px', marginTop: '10px' },
  button: { padding: '8px 16px', cursor: 'pointer', borderRadius: '4px', border: 'none', backgroundColor: '#007bff', color: 'white', marginRight: '5px' },
  tip: { padding: '15px', backgroundColor: '#fff3cd', borderLeft: '4px solid #ffc107', borderRadius: '4px' },
  reason: { padding: '10px', backgroundColor: '#f0f7ff', borderRadius: '4px', marginBottom: '10px' },
  rule: { padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '4px', marginBottom: '10px' },
  warning: { padding: '15px', backgroundColor: '#ffe6e6', borderLeft: '4px solid #ff0000', borderRadius: '4px' },
  list: { marginLeft: '20px', lineHeight: '1.8' },
  performance: { display: 'grid', gap: '15px', marginTop: '15px' },
  perfItem: { padding: '15px', backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '4px' },
  timeline: { display: 'flex', gap: '5px', marginTop: '10px' },
  timelineItem: { padding: '10px', backgroundColor: '#ff6b6b', color: 'white', borderRadius: '4px', textAlign: 'center' as const },
  perfNote: { fontSize: '12px', color: '#666', marginTop: '10px' },
  stepButtons: { display: 'flex', gap: '5px', marginBottom: '15px', flexWrap: 'wrap' as const },
  stepButton: { padding: '8px 12px', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  stepDisplay: { padding: '15px', backgroundColor: 'white', borderRadius: '4px', border: '2px solid #007bff' },
  listItem: { marginBottom: '8px', padding: '8px', backgroundColor: '#f0f0f0', borderRadius: '4px' },
};
