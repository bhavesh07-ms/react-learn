import { useMemo, useState } from 'react';

/**
 * useMemo DEEP DIVE
 * 
 * useMemo memoizes (caches) a computed value so it's only recalculated
 * when dependencies change.
 * 
 * Syntax: const value = useMemo(() => expensiveFunction(), [dependencies])
 * 
 * Use when:
 * - Calculation is expensive
 * - Value is passed to optimized child (useCallback in child)
 * - Multiple operations depend on the value
 */

export function UseMemoDetailedExample() {
  const [activeTab, setActiveTab] = useState<'overview' | 'performance' | 'examples' | 'pitfalls' | 'qa'>('overview');

  return (
    <div style={styles.container}>
      <h2>💾 useMemo - Deep Dive</h2>

      {/* Tab Navigation */}
      <div style={styles.tabNav}>
        <button 
          style={{...styles.tabBtn, ...(activeTab === 'overview' ? styles.tabBtnActive : {})}}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          style={{...styles.tabBtn, ...(activeTab === 'performance' ? styles.tabBtnActive : {})}}
          onClick={() => setActiveTab('performance')}
        >
          Performance
        </button>
        <button 
          style={{...styles.tabBtn, ...(activeTab === 'examples' ? styles.tabBtnActive : {})}}
          onClick={() => setActiveTab('examples')}
        >
          Examples
        </button>
        <button 
          style={{...styles.tabBtn, ...(activeTab === 'pitfalls' ? styles.tabBtnActive : {})}}
          onClick={() => setActiveTab('pitfalls')}
        >
          Pitfalls
        </button>
        <button 
          style={{...styles.tabBtn, ...(activeTab === 'qa' ? styles.tabBtnActive : {})}}
          onClick={() => setActiveTab('qa')}
        >
          Q&A
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div style={styles.section}>
          <h3>📚 What is useMemo?</h3>
          
          <div style={styles.card}>
            <h4>Syntax</h4>
            <pre style={styles.code}>
{`const memoizedValue = useMemo(
  () => expensiveCalculation(a, b),
  [a, b] // Dependencies
);
`}
            </pre>
          </div>

          <div style={styles.card}>
            <h4>How It Works</h4>
            <ol style={styles.list}>
              <li><strong>First render:</strong> Calculate value, store result</li>
              <li><strong>Next renders:</strong> If dependencies unchanged, return cached value</li>
              <li><strong>Dependencies change:</strong> Recalculate value</li>
            </ol>
          </div>

          <div style={styles.card}>
            <h4>When to Use useMemo</h4>
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHeader}>
                  <th style={styles.tableCell}>Scenario</th>
                  <th style={styles.tableCell}>Use useMemo?</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={styles.tableCell}>Expensive calculation (fibonacci, sorting large arrays)</td>
                  <td style={{...styles.tableCell, color: '#28a745'}}>✅ YES</td>
                </tr>
                <tr style={{backgroundColor: '#f9f9f9'}}>
                  <td style={styles.tableCell}>Simple operations (addition, string concat)</td>
                  <td style={{...styles.tableCell, color: '#dc3545'}}>❌ NO</td>
                </tr>
                <tr>
                  <td style={styles.tableCell}>Passing object to optimized child</td>
                  <td style={{...styles.tableCell, color: '#28a745'}}>✅ YES</td>
                </tr>
                <tr style={{backgroundColor: '#f9f9f9'}}>
                  <td style={styles.tableCell}>Avoiding useEffect infinite loops</td>
                  <td style={{...styles.tableCell, color: '#28a745'}}>✅ YES</td>
                </tr>
                <tr>
                  <td style={styles.tableCell}>Just storing a value (use useRef)</td>
                  <td style={{...styles.tableCell, color: '#dc3545'}}>❌ NO</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={styles.rule}>
            <h4>⚠️ Important</h4>
            <p><strong>Don't over-optimize!</strong> React is already very fast.</p>
            <p>Only use useMemo when you have a measurable performance problem.</p>
          </div>
        </div>
      )}

      {/* Performance Tab */}
      {activeTab === 'performance' && (
        <div style={styles.section}>
          <h3>⚡ Performance Impact</h3>

          <div style={styles.card}>
            <h4>Costs of useMemo</h4>
            <ul style={styles.list}>
              <li>💾 Memory: Storing cached values</li>
              <li>⏱️ Time: Dependency array comparison</li>
              <li>🧠 Cognitive: More complex code</li>
            </ul>
          </div>

          <div style={styles.card}>
            <h4>Benefits of useMemo</h4>
            <ul style={styles.list}>
              <li>⚡ Skips expensive calculations</li>
              <li>🔄 Prevents unnecessary child re-renders</li>
              <li>🚀 Keeps object reference stable (for dependencies)</li>
            </ul>
          </div>

          <FibonacciPerformanceDemo />

          <div style={styles.rule}>
            <h4>📊 Rule of Thumb</h4>
            <p>Only memoize if:</p>
            <ul style={styles.list}>
              <li>✅ Calculation takes  1ms</li>
              <li>✅ Prevents expensive child re-render</li>
              <li>✅ Child uses React.memo or has useCallback</li>
            </ul>
          </div>
        </div>
      )}

      {/* Examples Tab */}
      {activeTab === 'examples' && (
        <div style={styles.section}>
          <h3>🎯 Real-World Examples</h3>

          <SortingListExample />

          <FilteredSearchExample />

          <MemoVsNonMemoExample />

          <div style={styles.card}>
            <h4>Pattern: Avoiding Infinite useEffect</h4>
            <pre style={styles.code}>
{`// BAD - causes infinite loop
function Component({ data }) {
  const filtered = data.filter(x => x.active); // New array every render!
  useEffect(() => {
    console.log(filtered);
  }, [filtered]); // Triggers on every render
}

// GOOD - memoize the array
function Component({ data }) {
  const filtered = useMemo(
    () => data.filter(x => x.active),
    [data]
  );
  useEffect(() => {
    console.log(filtered);
  }, [filtered]); // Triggers only when data changes
}
`}
            </pre>
          </div>
        </div>
      )}

      {/* Pitfalls Tab */}
      {activeTab === 'pitfalls' && (
        <div style={styles.section}>
          <h3>⚠️ Common Pitfalls</h3>

          <div style={styles.pitfall}>
            <h4>❌ Pitfall 1: Memoizing simple values</h4>
            <pre style={styles.code}>
{`// BAD - overkill for simple calculation
function Component({ x, y }) {
  const sum = useMemo(() => x + y, [x, y]); // Unnecessary!
  return <div>{sum}</div>
}

// GOOD - direct calculation is fine
function Component({ x, y }) {
  return <div>{x + y}</div>
}
`}
            </pre>
          </div>

          <div style={styles.pitfall}>
            <h4>❌ Pitfall 2: Wrong dependency array</h4>
            <pre style={styles.code}>
{`// BAD - missing dependency
function Component({ items }) {
  const sorted = useMemo(
    () => [...items].sort(),
    [] // Missing items! Will use old data
  );
  return <ul>{sorted.map(i => <li key={i}>{i}</li>)}</ul>
}

// GOOD - include all dependencies
function Component({ items }) {
  const sorted = useMemo(
    () => [...items].sort(),
    [items] // Includes items
  );
  return <ul>{sorted.map(i => <li key={i}>{i}</li>)}</ul>
}
`}
            </pre>
          </div>

          <div style={styles.pitfall}>
            <h4>❌ Pitfall 3: Memoizing object properties</h4>
            <pre style={styles.code}>
{`// BAD - memo object but not properties
function Component({ config }) {
  const settings = useMemo(() => config, [config]); // useless
  return <Child settings={settings} />
}

// GOOD - memo entire object if needed by Child
function Component({ config }) {
  const settings = useMemo(
    () => ({ ...config, id: Math.random() }),
    [config]
  );
  return <Child settings={settings} />
}
`}
            </pre>
          </div>

          <div style={styles.rule}>
            <h4>🔴 Red Flags</h4>
            <p>Don't use useMemo if:</p>
            <ul style={styles.list}>
              <li>❌ Value never changes</li>
              <li>❌ Calculation is instantaneous</li>
              <li>❌ You're guessing at performance</li>
              <li>❌ Making code harder to read</li>
            </ul>
          </div>
        </div>
      )}

      {/* Q&A Tab */}
      {activeTab === 'qa' && (
        <div style={styles.section}>
          <h3>❓ Common Questions</h3>

          <details style={styles.details}>
            <summary style={styles.summary}>
              Q: useMemo vs useCallback - what's the difference?
            </summary>
            <pre style={styles.code}>
{`// useMemo - memoizes VALUE
const expensiveValue = useMemo(
  () => fibonacci(n),
  [n]
);

// useCallback - memoizes FUNCTION
const handleClick = useCallback(
  () => console.log('clicked'),
  [dependency]
);

// Both prevent unnecessary re-renders in children:
// - useMemo: when passing object/array props
// - useCallback: when passing function props
`}
            </pre>
          </details>

          <details style={styles.details}>
            <summary style={styles.summary}>
              Q: When should I memoize in useEffect dependency?
            </summary>
            <div style={styles.card}>
              <p><strong>Always memoize objects/arrays in useEffect dependencies:</strong></p>
              <pre style={styles.code}>
{`// BAD - infinite loop
function Component({ items }) {
  useEffect(() => {
    // This runs every render because 'items' is new array
  }, [items]);
}

// GOOD - memoize the dependency
function Component({ items }) {
  const memoizedItems = useMemo(() => items, [items]);
  useEffect(() => {
    // Only runs when memoizedItems actually changes
  }, [memoizedItems]);
}
`}
              </pre>
            </div>
          </details>

          <details style={styles.details}>
            <summary style={styles.summary}>
              Q: Does useMemo actually improve performance?
            </summary>
            <div style={styles.card}>
              <p><strong>It depends:</strong></p>
              <ul style={styles.list}>
                <li>✅ Yes: If calculation is expensive ({'>'} 1ms) and runs frequently</li>
                <li>✅ Yes: If prevents unnecessary child re-renders</li>
                <li>❌ No: If calculation is instant or rarely runs</li>
                <li>❌ No: If you're just "playing it safe"</li>
              </ul>
              <p style={{marginTop: '1rem'}}>
                <strong>Measure first!</strong> Use React DevTools Profiler to see actual impact.
              </p>
            </div>
          </details>

          <details style={styles.details}>
            <summary style={styles.summary}>
              Q: Should I always memoize props before passing to React.memo child?
            </summary>
            <div style={styles.card}>
              <p><strong>Only if the prop is an object/array:</strong></p>
              <pre style={styles.code}>
{`// Don't need useMemo
<Child count={count} name={name} /> // Primitives

// DO need useMemo
const config = useMemo(() => ({ color, size }), [color, size]);
<Child config={config} /> // Object

// Alternatively, use React.memo deeply
const Child = React.memo(({ config }) => ...)
`}
              </pre>
            </div>
          </details>

          <details style={styles.details}>
            <summary style={styles.summary}>
              Q: Can useMemo replace useState?
            </summary>
            <div style={styles.card}>
              <p><strong>No, they serve different purposes:</strong></p>
              <ul style={styles.list}>
                <li><strong>useState:</strong> Value can be updated by user/component</li>
                <li><strong>useMemo:</strong> Value is derived from other values</li>
              </ul>
              <pre style={styles.code}>
{`// useState - user controls the value
const [name, setName] = useState('');

// useMemo - derived from name
const greeting = useMemo(
  () => \`Hello \${name}\`,
  [name]
);
`}
              </pre>
            </div>
          </details>
        </div>
      )}
    </div>
  );
}

// Real-world examples

function FibonacciPerformanceDemo() {
  const [n, setN] = useState(25);
  const [renderCount, setRenderCount] = useState(0);

  const fibonacci = (num: number): number => {
    if (num <= 1) return num;
    return fibonacci(num - 1) + fibonacci(num - 2);
  };

  // Without useMemo - recalculates every render
  const fib = fibonacci(n);

  // With useMemo - caches result
  const fibMemoized = useMemo(() => fibonacci(n), [n]);

  return (
    <div style={styles.card}>
      <h4>Performance Demo: Fibonacci Calculation</h4>
      <div style={{display: 'flex', gap: '20px', marginTop: '20px', flexWrap: 'wrap' as const}}>
        <div style={{flex: 1, minWidth: '250px'}}>
          <label>
            Fibonacci(n): 
            <input 
              type="range"
              min="20"
              max="30"
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
              style={{marginLeft: '10px'}}
            />
            <span style={{marginLeft: '10px', fontWeight: 'bold', color: '#667eea'}}>{n}</span>
          </label>
          <div style={{marginTop: '15px', fontSize: '14px'}}>
            <div>Result: <strong>{fib}</strong></div>
            <div>Re-renders: <strong style={{color: '#dc3545'}}>{renderCount}</strong></div>
          </div>
          <button 
            onClick={() => setRenderCount(renderCount + 1)}
            style={{...styles.button, marginTop: '10px'}}
          >
            Force Re-render
          </button>
        </div>

        <div style={{flex: 1, minWidth: '250px', background: '#e6ffe6', padding: '15px', borderRadius: '6px'}}>
          <h5 style={{margin: '0 0 10px 0', color: '#00aa00'}}>✅ With useMemo</h5>
          <p style={{margin: '0 0 10px 0', fontSize: '12px', color: '#555'}}>
            Click "Force Re-render" - <strong>no recalculation</strong> (fast!)
          </p>
          <p style={{margin: 0, fontSize: '14px'}}>
            Result cached: <strong>{fibMemoized}</strong>
          </p>
        </div>
      </div>

      <pre style={styles.code}>
{`const [n, setN] = useState(25);

// WITHOUT useMemo - recalculates every render
const fib = fibonacci(n);

// WITH useMemo - only recalculates when n changes
const fibMemoized = useMemo(() => fibonacci(n), [n]);
`}
      </pre>
    </div>
  );
}

function SortingListExample() {
  const [items, setItems] = useState(['zebra', 'apple', 'mango']);
  const [sortCount, setSortCount] = useState(0);

  // Without memoization - sorts every render
  const sorted = useMemo(() => [...items].sort(), [items]);

  return (
    <div style={styles.card}>
      <h4>Example: Sorting Large List</h4>
      <div style={{display: 'flex', gap: '20px', marginTop: '15px'}}>
        <div style={{flex: 1}}>
          <h5>Items List</h5>
          <ul style={styles.list}>
            {sorted.map(item => <li key={item}>{item}</li>)}
          </ul>
          <input 
            type="text"
            placeholder="Add item"
            onKeyPress={(e) => {
              if (e.key === 'Enter' && (e.target as HTMLInputElement).value) {
                setItems([...items, (e.target as HTMLInputElement).value]);
                (e.target as HTMLInputElement).value = '';
              }
            }}
            style={styles.input}
          />
        </div>
        <div style={{flex: 1, background: '#f0f7ff', padding: '15px', borderRadius: '6px'}}>
          <p>Sort count: <strong style={{color: '#667eea'}}>{sortCount}</strong></p>
          <button 
            onClick={() => setSortCount(sortCount + 1)}
            style={styles.button}
          >
            Force Sort (Re-render)
          </button>
          <p style={{marginTop: '15px', fontSize: '12px', color: '#666'}}>
            Click button - <strong>no re-sort needed</strong> (useMemo caches result)
          </p>
        </div>
      </div>
    </div>
  );
}

function FilteredSearchExample() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCount, setFilterCount] = useState(0);

  const allUsers = ['Alice', 'Bob', 'Charlie', 'David', 'Eve', 'Frank'];

  // Memoize filtered results
  const filteredUsers = useMemo(() => {
    return allUsers.filter(user => 
      user.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div style={styles.card}>
      <h4>Example: Search with Memoization</h4>
      <div style={{marginTop: '15px'}}>
        <input 
          type="text"
          placeholder="Search users..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.input}
        />
        <div style={{marginTop: '15px'}}>
          <h5>Results ({filteredUsers.length})</h5>
          <ul style={styles.list}>
            {filteredUsers.length > 0 ? (
              filteredUsers.map(user => <li key={user}>{user}</li>)
            ) : (
              <li style={{color: '#999'}}>No users found</li>
            )}
          </ul>
        </div>
        <button 
          onClick={() => setFilterCount(filterCount + 1)}
          style={{...styles.button, marginTop: '15px'}}
        >
          Force Re-render (Count: {filterCount})
        </button>
        <p style={{marginTop: '10px', fontSize: '12px', color: '#666'}}>
          Click button - <strong>filter uses cached result</strong> (no re-filter)
        </p>
      </div>
    </div>
  );
}

function MemoVsNonMemoExample() {
  const [toggle, setToggle] = useState(false);
  const [calculation, setCalculation] = useState(0);

  const expensiveValue = useMemo(() => {
    let sum = 0;
    for (let i = 0; i < 100000000; i++) {
      sum += i;
    }
    return sum;
  }, []);

  return (
    <div style={styles.card}>
      <h4>Example: Memoization vs Without</h4>
      <div style={{marginTop: '15px'}}>
        <button 
          onClick={() => setToggle(!toggle)}
          style={styles.button}
        >
          Toggle (Forces re-render)
        </button>
        <button 
          onClick={() => setCalculation(calculation + 1)}
          style={{...styles.button, marginLeft: '10px'}}
        >
          Trigger Calculation
        </button>
        <div style={{marginTop: '20px'}}>
          <p><strong>Toggle state:</strong> {String(toggle)}</p>
          <p><strong>Expensive value:</strong> {expensiveValue}</p>
          <p style={{fontSize: '12px', color: '#666', marginTop: '10px'}}>
            ✅ Value is memoized - clicking Toggle doesn't recalculate
          </p>
        </div>
      </div>
    </div>
  );
}

// Styles
const styles = {
  container: { maxWidth: '1000px', margin: '0 auto', padding: '20px' },
  section: { marginTop: '30px' },
  card: { background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '20px', borderLeft: '4px solid #667eea' },
  tabNav: { display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' as const },
  tabBtn: { padding: '10px 15px', border: '2px solid #ddd', background: 'white', borderRadius: '6px', cursor: 'pointer', fontSize: '14px', transition: 'all 0.3s' },
  tabBtnActive: { background: '#667eea', color: 'white', borderColor: '#667eea' },
  table: { width: '100%', borderCollapse: 'collapse' as const, marginTop: '15px' },
  tableHeader: { backgroundColor: '#667eea', color: 'white' },
  tableCell: { padding: '12px', textAlign: 'left' as const, borderBottom: '1px solid #ddd' },
  rule: { background: '#e6ffe6', padding: '20px', borderRadius: '8px', borderLeft: '4px solid #00aa00', marginTop: '20px' },
  list: { marginLeft: '20px', lineHeight: '1.8' },
  code: { background: 'white', padding: '15px', borderRadius: '6px', overflow: 'auto', fontFamily: 'monospace', fontSize: '13px', marginTop: '10px', border: '1px solid #ddd' },
  input: { padding: '10px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '14px', width: '100%', marginTop: '10px' },
  button: { padding: '10px 15px', background: '#667eea', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px' },
  details: { marginBottom: '20px', background: '#f9f9f9', padding: '15px', borderRadius: '6px', border: '1px solid #ddd' },
  summary: { cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' as const, color: '#667eea' },
  pitfall: { background: '#fff3cd', padding: '20px', borderRadius: '8px', marginBottom: '15px', borderLeft: '4px solid #ffc107' },
};
