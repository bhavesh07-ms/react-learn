import { useRef, useState } from 'react';

/**
 * useRef DEEP DIVE
 * 
 * useRef returns a mutable object that persists for the lifetime of the component.
 * Unlike state, updating a ref does NOT trigger a re-render.
 * 
 * Two main use cases:
 * 1. Access DOM elements directly
 * 2. Store mutable values that shouldn't cause re-renders
 */

export function UseRefDetailedExample() {
  const [activeTab, setActiveTab] = useState<'overview' | 'domaccess' | 'mutable' | 'pitfalls' | 'qa'>('overview');

  return (
    <div style={styles.container}>
      <h2>🔗 useRef - Deep Dive</h2>

      {/* Tab Navigation */}
      <div style={styles.tabNav}>
        <button 
          style={{...styles.tabBtn, ...(activeTab === 'overview' ? styles.tabBtnActive : {})}}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          style={{...styles.tabBtn, ...(activeTab === 'domaccess' ? styles.tabBtnActive : {})}}
          onClick={() => setActiveTab('domaccess')}
        >
          DOM Access
        </button>
        <button 
          style={{...styles.tabBtn, ...(activeTab === 'mutable' ? styles.tabBtnActive : {})}}
          onClick={() => setActiveTab('mutable')}
        >
          Mutable Values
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
          <h3>📚 What is useRef?</h3>
          
          <div style={styles.card}>
            <h4>Syntax</h4>
            <pre style={styles.code}>
{`const ref = useRef(initialValue);
// Access current value:
const value = ref.current;
`}
            </pre>
          </div>

          <div style={styles.card}>
            <h4>Key Characteristics</h4>
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHeader}>
                  <th style={styles.tableCell}>Feature</th>
                  <th style={styles.tableCell}>useRef</th>
                  <th style={styles.tableCell}>useState</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={styles.tableCell}>Triggers re-render</td>
                  <td style={{...styles.tableCell, color: '#dc3545'}}>❌ No</td>
                  <td style={{...styles.tableCell, color: '#28a745'}}>✅ Yes</td>
                </tr>
                <tr style={{backgroundColor: '#f9f9f9'}}>
                  <td style={styles.tableCell}>Mutable</td>
                  <td style={{...styles.tableCell, color: '#28a745'}}>✅ Yes</td>
                  <td style={{...styles.tableCell, color: '#dc3545'}}>❌ No (immutable)</td>
                </tr>
                <tr>
                  <td style={styles.tableCell}>Persists across renders</td>
                  <td style={{...styles.tableCell, color: '#28a745'}}>✅ Yes</td>
                  <td style={{...styles.tableCell, color: '#28a745'}}>✅ Yes</td>
                </tr>
                <tr style={{backgroundColor: '#f9f9f9'}}>
                  <td style={styles.tableCell}>Returns same object</td>
                  <td style={{...styles.tableCell, color: '#28a745'}}>✅ Yes (===)</td>
                  <td style={{...styles.tableCell, color: '#dc3545'}}>❌ No</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={styles.rule}>
            <h4>🎯 Remember</h4>
            <p><strong>useRef is like an instance variable in class components</strong></p>
            <p>Use refs sparingly! They break the declarative nature of React.</p>
          </div>
        </div>
      )}

      {/* DOM Access Tab */}
      {activeTab === 'domaccess' && (
        <div style={styles.section}>
          <h3>🎯 Accessing DOM Elements</h3>
          
          <div style={styles.card}>
            <h4>Why access DOM directly?</h4>
            <ul style={styles.list}>
              <li>🎵 Managing focus, text selection, or media playback</li>
              <li>⏱️ Triggering animations</li>
              <li>📝 Integrating with third-party DOM libraries</li>
              <li>🔍 Getting real DOM values (not reflected in state)</li>
            </ul>
          </div>

          <FocusInputExample />

          <TextSelectionExample />

          <div style={styles.rule}>
            <h4>⚠️ When NOT to use refs</h4>
            <p>Don't use refs for anything that can be done declaratively.</p>
            <p>❌ Instead of: <code style={{backgroundColor: '#fff3cd', padding: '2px 4px'}}>ref.current.textContent = 'Hello'</code></p>
            <p>✅ Use state: <code style={{backgroundColor: '#d4edda', padding: '2px 4px'}}>const [text, setText] = useState('Hello')</code></p>
          </div>
        </div>
      )}

      {/* Mutable Values Tab */}
      {activeTab === 'mutable' && (
        <div style={styles.section}>
          <h3>💾 Storing Mutable Values</h3>
          
          <div style={styles.card}>
            <h4>Use Case: Variables that don't need re-render</h4>
            <p>Use refs to store values that:</p>
            <ul style={styles.list}>
              <li>Change frequently</li>
              <li>Don't affect the UI</li>
              <li>Shouldn't trigger re-render</li>
            </ul>
          </div>

          <TimerExample />

          <div style={styles.card}>
            <h4>Real-World Example: Tracking Previous Value</h4>
            <pre style={styles.code}>
{`function Counter({ count }) {
  const prevCountRef = useRef();

  useEffect(() => {
    // Store previous count after render
    prevCountRef.current = count;
  }, [count]);

  return <h1>Now: {count}, before: {prevCountRef.current}</h1>
}
`}
            </pre>
          </div>

          <PreviousValueExample />

          <div style={styles.rule}>
            <h4>🔔 Key Point</h4>
            <p>If you update a ref in useEffect or event handler, it doesn't cause a re-render.</p>
            <p>Use this to avoid infinite loops!</p>
          </div>
        </div>
      )}

      {/* Pitfalls Tab */}
      {activeTab === 'pitfalls' && (
        <div style={styles.section}>
          <h3>⚠️ Common Pitfalls</h3>

          <div style={styles.pitfall}>
            <h4>❌ Pitfall 1: Using ref.current in render</h4>
            <pre style={styles.code}>
{`// BAD - Reads ref in render
function Component() {
  const ref = useRef(0);
  return <div>{ref.current}</div> // Always shows 0!
}

// GOOD - Use state if you need to display
function Component() {
  const [value, setValue] = useState(0);
  return <div>{value}</div>
}
`}
            </pre>
          </div>

          <div style={styles.pitfall}>
            <h4>❌ Pitfall 2: Modifying ref.current during render</h4>
            <pre style={styles.code}>
{`// BAD - Mutates during render
function Component() {
  const ref = useRef(0);
  ref.current++; // BAD! Side effect during render
  return <div>{ref.current}</div>
}

// GOOD - Use useEffect
function Component() {
  const ref = useRef(0);
  useEffect(() => {
    ref.current++;
  }, []);
  return <div>{ref.current}</div>
}
`}
            </pre>
          </div>

          <div style={styles.pitfall}>
            <h4>❌ Pitfall 3: Ref callback deps</h4>
            <pre style={styles.code}>
{`// BAD - Ref callback recreated every render
function Component() {
  const ref = useRef(null);
  const handleRef = (element) => {
    ref.current = element;
  };
  return <input ref={handleRef} /> // Callback called every render!
}

// GOOD - Use useCallback
function Component() {
  const ref = useRef(null);
  const handleRef = useCallback((element) => {
    ref.current = element;
  }, []);
  return <input ref={handleRef} />
}
`}
            </pre>
          </div>

          <div style={styles.rule}>
            <h4>🔐 Safety Rule</h4>
            <p>If you're using refs, you're probably doing something that could be done with state/hooks.</p>
            <p>Use refs as a last resort!</p>
          </div>
        </div>
      )}

      {/* Q&A Tab */}
      {activeTab === 'qa' && (
        <div style={styles.section}>
          <h3>❓ Common Questions</h3>

          <details style={styles.details}>
            <summary style={styles.summary}>
              Q: What's the difference between useRef and creating a variable?
            </summary>
            <pre style={styles.code}>
{`// Variable - recreated every render
function Component() {
  let count = 0;
  return (
    <button onClick={() => count++}>
      {count} // Always shows 0!
    </button>
  );
}

// useRef - persists across renders
function Component() {
  const count = useRef(0);
  return (
    <button onClick={() => count.current++}>
      {count.current} // Updates properly
    </button>
  );
}
`}
            </pre>
          </details>

          <details style={styles.details}>
            <summary style={styles.summary}>
              Q: When should I use useRef vs useState?
            </summary>
            <div style={styles.card}>
              <p><strong>Use useState if:</strong></p>
              <ul style={styles.list}>
                <li>✅ Value is displayed in UI</li>
                <li>✅ Change should re-render component</li>
                <li>✅ Multiple updates in sequence</li>
              </ul>

              <p style={{marginTop: '1rem'}}><strong>Use useRef if:</strong></p>
              <ul style={styles.list}>
                <li>✅ Value is NOT displayed in UI</li>
                <li>✅ Don't need re-render on change</li>
                <li>✅ Accessing DOM directly</li>
                <li>✅ Storing previous value</li>
              </ul>
            </div>
          </details>

          <details style={styles.details}>
            <summary style={styles.summary}>
              Q: Can I use ref to prevent re-renders?
            </summary>
            <div style={styles.card}>
              <p>Yes, but think carefully:</p>
              <pre style={styles.code}>
{`// Skips expensive calculation
function Component() {
  const resultRef = useRef(null);
  const inputRef = useRef(null);

  function calculate() {
    resultRef.current = expensiveCalculation(inputRef.current.value);
    // Component doesn't re-render, no UI update
  }

  return <input ref={inputRef} onChange={calculate} />
}

// Better: Use useMemo
function Component() {
  const [input, setInput] = useState('');
  const result = useMemo(
    () => expensiveCalculation(input),
    [input]
  );
  return <div>{result}</div>
}
`}
              </pre>
            </div>
          </details>

          <details style={styles.details}>
            <summary style={styles.summary}>
              Q: Is it bad to use refs?
            </summary>
            <div style={styles.card}>
              <p>Not bad, but should be rare:</p>
              <ul style={styles.list}>
                <li>✅ Good: Focusing input, playing audio, integrating libraries</li>
                <li>❌ Bad: Replacing state, accessing sibling refs, storing derived data</li>
              </ul>
              <p><strong>Refs break the declarative pattern.</strong> Use them only when necessary.</p>
            </div>
          </details>
        </div>
      )}
    </div>
  );
}

// Real-world examples

function FocusInputExample() {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  return (
    <div style={styles.card}>
      <h4>Example 1: Auto-focus Input</h4>
      <div style={{display: 'flex', gap: '10px', alignItems: 'center', marginTop: '10px'}}>
        <input 
          ref={inputRef}
          type="text"
          placeholder="Click button to focus"
          style={styles.input}
        />
        <button onClick={handleFocus} style={styles.button}>
          Focus Input
        </button>
      </div>
      <pre style={styles.code}>
{`const inputRef = useRef(null);
const handleFocus = () => inputRef.current?.focus();
return <>
  <input ref={inputRef} />
  <button onClick={handleFocus}>Focus</button>
</>
`}
      </pre>
    </div>
  );
}

function TextSelectionExample() {
  const textRef = useRef<HTMLTextAreaElement>(null);

  const handleSelectAll = () => {
    textRef.current?.select();
  };

  return (
    <div style={styles.card}>
      <h4>Example 2: Select All Text</h4>
      <textarea 
        ref={textRef}
        defaultValue="Select this text with the button"
        style={{...styles.input, fontFamily: 'monospace', height: '100px'}}
      />
      <button onClick={handleSelectAll} style={{...styles.button, marginTop: '10px'}}>
        Select All
      </button>
      <pre style={styles.code}>
{`const textRef = useRef(null);
const handleSelectAll = () => textRef.current?.select();
`}
      </pre>
    </div>
  );
}

function TimerExample() {
  const [isRunning, setIsRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handleStart = () => {
    if (isRunning) return;
    setIsRunning(true);
    
    // Store interval ID without causing re-render
    intervalRef.current = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);
  };

  const handleStop = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsRunning(false);
  };

  const handleReset = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setSeconds(0);
    setIsRunning(false);
  };

  return (
    <div style={styles.card}>
      <h4>Example 3: Timer with Ref (Store Interval ID)</h4>
      <div style={{textAlign: 'center', padding: '20px'}}>
        <div style={{fontSize: '3rem', fontWeight: 'bold', color: '#667eea', marginBottom: '20px'}}>
          {seconds}s
        </div>
        <div style={{display: 'flex', gap: '10px', justifyContent: 'center'}}>
          <button onClick={handleStart} disabled={isRunning} style={{...styles.button, opacity: isRunning ? 0.5 : 1}}>
            Start
          </button>
          <button onClick={handleStop} disabled={!isRunning} style={{...styles.button, opacity: !isRunning ? 0.5 : 1}}>
            Stop
          </button>
          <button onClick={handleReset} style={styles.button}>
            Reset
          </button>
        </div>
      </div>
      <pre style={styles.code}>
{`const intervalRef = useRef(null);

const handleStart = () => {
  // Store interval ID in ref (doesn't trigger re-render)
  intervalRef.current = setInterval(() => {
    setSeconds(s => s + 1);
  }, 1000);
};

const handleStop = () => {
  clearInterval(intervalRef.current);
  intervalRef.current = null;
};
`}
      </pre>
    </div>
  );
}

function PreviousValueExample() {
  const [count, setCount] = useState(0);
  const prevCountRef = useRef<number>(0);

  // Store previous value after render
  const updatePrevious = () => {
    prevCountRef.current = count;
  };

  return (
    <div style={styles.card}>
      <h4>Example 4: Track Previous Value</h4>
      <div style={{textAlign: 'center', padding: '20px'}}>
        <div style={{fontSize: '1.5rem', marginBottom: '20px'}}>
          <div>Current: <strong style={{color: '#667eea'}}>{count}</strong></div>
          <div>Previous: <strong style={{color: '#764ba2'}}>{prevCountRef.current ?? 'N/A'}</strong></div>
        </div>
        <button onClick={() => { setCount(count + 1); updatePrevious(); }} style={styles.button}>
          Increment
        </button>
        <button onClick={() => { setCount(count - 1); updatePrevious(); }} style={{...styles.button, marginLeft: '10px'}}>
          Decrement
        </button>
      </div>
      <pre style={styles.code}>
{`const [count, setCount] = useState(0);
const prevCountRef = useRef();

const handleIncrement = () => {
  setCount(count + 1);
  prevCountRef.current = count; // Store after update
};
`}
      </pre>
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
  input: { padding: '10px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '14px', flex: 1 },
  button: { padding: '10px 15px', background: '#667eea', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px' },
  details: { marginBottom: '20px', background: '#f9f9f9', padding: '15px', borderRadius: '6px', border: '1px solid #ddd' },
  summary: { cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' as const, color: '#667eea' },
  pitfall: { background: '#fff3cd', padding: '20px', borderRadius: '8px', marginBottom: '15px', borderLeft: '4px solid #ffc107' },
};
