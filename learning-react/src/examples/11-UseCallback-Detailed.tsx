import { useCallback, useState } from 'react';

/**
 * useCallback DEEP DIVE
 * 
 * useCallback memoizes a FUNCTION so it maintains the same reference
 * across renders (unless dependencies change).
 * 
 * Syntax: const func = useCallback(() => {...}, [dependencies])
 * 
 * Why? Functions are recreated every render.
 * If you pass a function to a React.memo child,
 * the new function reference causes a re-render.
 */

export function UseCallbackDetailedExample() {
  const [activeTab, setActiveTab] = useState<'overview' | 'comparison' | 'examples' | 'pitfalls' | 'qa'>('overview');

  return (
    <div style={styles.container}>
      <h2>⚡ useCallback - Deep Dive</h2>

      {/* Tab Navigation */}
      <div style={styles.tabNav}>
        <button 
          style={{...styles.tabBtn, ...(activeTab === 'overview' ? styles.tabBtnActive : {})}}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          style={{...styles.tabBtn, ...(activeTab === 'comparison' ? styles.tabBtnActive : {})}}
          onClick={() => setActiveTab('comparison')}
        >
          vs useMemo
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
          <h3>📚 What is useCallback?</h3>
          
          <div style={styles.card}>
            <h4>Syntax</h4>
            <pre style={styles.code}>
{`const memoizedCallback = useCallback(
  (arg) => {
    doSomething(arg);
  },
  [dependencies]
);
`}
            </pre>
          </div>

          <div style={styles.card}>
            <h4>The Core Problem</h4>
            <pre style={styles.code}>
{`function Parent() {
  const handleClick = () => console.log('clicked');
  
  // Every render, handleClick is a NEW function
  return <Child onClick={handleClick} />
}

// Even if Child is optimized with React.memo,
// it still re-renders because onClick changed!
`}
            </pre>
          </div>

          <div style={styles.card}>
            <h4>How useCallback Helps</h4>
            <pre style={styles.code}>
{`function Parent() {
  const handleClick = useCallback(() => {
    console.log('clicked');
  }, []); // Empty deps = function never changes
  
  // handleClick is the SAME function every render
  return <Child onClick={handleClick} />
}

// Now React.memo child doesn't re-render unnecessarily
`}
            </pre>
          </div>

          <div style={styles.rule}>
            <h4>⚡ When to Use useCallback</h4>
            <ul style={styles.list}>
              <li>✅ Passing function to React.memo child</li>
              <li>✅ Function is dependency in useEffect/useMemo</li>
              <li>✅ Function updates values in parent (callbacks)</li>
              <li>❌ Simple click handlers that don't need optimization</li>
              <li>❌ Functions that are never passed as props</li>
            </ul>
          </div>
        </div>
      )}

      {/* Comparison Tab */}
      {activeTab === 'comparison' && (
        <div style={styles.section}>
          <h3>🔀 useCallback vs useMemo</h3>

          <div style={styles.card}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHeader}>
                  <th style={styles.tableCell}>Aspect</th>
                  <th style={styles.tableCell}>useCallback</th>
                  <th style={styles.tableCell}>useMemo</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={styles.tableCell}><strong>What it memoizes</strong></td>
                  <td style={styles.tableCell}>Function</td>
                  <td style={styles.tableCell}>Value</td>
                </tr>
                <tr style={{backgroundColor: '#f9f9f9'}}>
                  <td style={styles.tableCell}><strong>Syntax</strong></td>
                  <td style={{...styles.tableCell, fontFamily: 'monospace', fontSize: '12px'}}>useCallback(() = {}, [])</td>
                  <td style={{...styles.tableCell, fontFamily: 'monospace', fontSize: '12px'}}>useMemo(() = value, [])</td>
                </tr>
                <tr>
                  <td style={styles.tableCell}><strong>Use case</strong></td>
                  <td style={styles.tableCell}>Stable function reference</td>
                  <td style={styles.tableCell}>Expensive calculation</td>
                </tr>
                <tr style={{backgroundColor: '#f9f9f9'}}>
                  <td style={styles.tableCell}><strong>Prevents re-render</strong></td>
                  <td style={styles.tableCell}>If child uses React.memo</td>
                  <td style={styles.tableCell}>If child uses React.memo</td>
                </tr>
                <tr>
                  <td style={styles.tableCell}><strong>Returns</strong></td>
                  <td style={styles.tableCell}>Function reference</td>
                  <td style={styles.tableCell}>Any value</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={styles.card}>
            <h4>Side-by-Side Comparison</h4>
            <pre style={styles.code}>
{`// useCallback for functions
const handleClick = useCallback(
  () => doSomething(),
  [dependency]
);

// useMemo for values
const value = useMemo(
  () => expensiveCalculation(),
  [dependency]
);

// They're basically the same:
// useCallback(fn, deps) === useMemo(() => fn, deps)
`}
            </pre>
          </div>

          <div style={styles.rule}>
            <h4>💡 Mnemonic</h4>
            <p><strong>"useCallback = useMemo for functions"</strong></p>
            <p>Same optimization technique, different data types.</p>
          </div>
        </div>
      )}

      {/* Examples Tab */}
      {activeTab === 'examples' && (
        <div style={styles.section}>
          <h3>🎯 Real-World Examples</h3>

          <ParentChildOptimizationExample />

          <CallbackChainExample />

          <FormHandlerExample />

          <div style={styles.card}>
            <h4>Pattern: useCallback with Dependencies</h4>
            <pre style={styles.code}>
{`function Parent({ userId }) {
  // Function depends on userId
  const fetchUser = useCallback(async () => {
    const response = await fetch(\`/api/users/\${userId}\`);
    return response.json();
  }, [userId]); // Dependencies determine when to update
  
  return <Child onFetch={fetchUser} />
}

// When userId changes, fetchUser updates
// Child re-renders only because callback changed
// (not because of userId prop)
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
            <h4>❌ Pitfall 1: useCallback without React.memo child</h4>
            <pre style={styles.code}>
{`// BAD - pointless useCallback
function Parent() {
  const handleClick = useCallback(() => {
    console.log('clicked');
  }, []);
  
  return <div onClick={handleClick}>Click me</div>
  // No optimization - not passing to optimized child
}

// GOOD - only use with React.memo
const Child = React.memo(({ onClick }) => (
  <button onClick={onClick}>Click</button>
));

function Parent() {
  const handleClick = useCallback(() => {
    console.log('clicked');
  }, []);
  
  return <Child onClick={handleClick} />
  // Now it's worth it!
}
`}
            </pre>
          </div>

          <div style={styles.pitfall}>
            <h4>❌ Pitfall 2: Missing dependencies</h4>
            <pre style={styles.code}>
{`// BAD - missing dependency
function Parent({ userId }) {
  const handleFetch = useCallback(() => {
    fetch(\`/api/users/\${userId}\`) // Uses old userId!
  }, []); // Missing userId!
  
  return <Child onFetch={handleFetch} />
}

// GOOD - include all dependencies
function Parent({ userId }) {
  const handleFetch = useCallback(() => {
    fetch(\`/api/users/\${userId}\`)
  }, [userId]); // Includes userId
  
  return <Child onFetch={handleFetch} />
}
`}
            </pre>
          </div>

          <div style={styles.pitfall}>
            <h4>❌ Pitfall 3: Over-optimizing</h4>
            <pre style={styles.code}>
{`// BAD - callback doesn't need optimization
function Parent() {
  // Every click is instant, not expensive
  const handleClick = useCallback(() => {
    setCount(count + 1);
  }, [count]); // Unnecessary!
  
  return <button onClick={handleClick}>Count</button>
}

// GOOD - only optimize if needed
function Parent() {
  // Let React handle simple handlers
  return <button onClick={() => setCount(count + 1)}>Count</button>
}
`}
            </pre>
          </div>

          <div style={styles.rule}>
            <h4>🚨 Red Flags</h4>
            <p>Don't use useCallback if:</p>
            <ul style={styles.list}>
              <li>❌ Handler doesn't go to child component</li>
              <li>❌ Child doesn't use React.memo</li>
              <li>❌ Function doesn't depend on props/state</li>
              <li>❌ You're "just in case" optimizing</li>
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
              Q: Why does the function need to be memoized if dependencies don't change?
            </summary>
            <pre style={styles.code}>
{`// Without useCallback - new function every render
function Parent() {
  const handleClick = () => console.log('clicked');
  
  // Even if other state changes, handleClick is new
  // Child with React.memo will re-render
  return <Child onClick={handleClick} />
}

// With useCallback - same function if deps don't change
function Parent() {
  const handleClick = useCallback(() => {
    console.log('clicked');
  }, []); // Empty = never changes
  
  // handleClick is always the same
  // Child with React.memo won't re-render
  return <Child onClick={handleClick} />
}
`}
            </pre>
          </details>

          <details style={styles.details}>
            <summary style={styles.summary}>
              Q: Do I need useCallback for all event handlers?
            </summary>
            <div style={styles.card}>
              <p><strong>No! Only when:</strong></p>
              <ul style={styles.list}>
                <li>✅ Handler passed to React.memo child</li>
                <li>✅ Handler used in useEffect dependency</li>
                <li>✅ Handler depends on many props</li>
              </ul>
              <p style={{marginTop: '1rem'}}>For simple onClick on non-memoized elements, just use inline functions.</p>
            </div>
          </details>

          <details style={styles.details}>
            <summary style={styles.summary}>
              Q: When does useCallback actually prevent re-renders?
            </summary>
            <pre style={styles.code}>
{`// useCallback prevents re-render ONLY if:
// 1. Function is passed to React.memo child
// 2. Child compares props by reference (===)

const Child = React.memo(({ onClick }) => {
  // React.memo checks if props changed
  // onClick === previousProps.onClick ?
  // If yes, skip re-render
  return <button onClick={onClick}>Click</button>
});

function Parent() {
  // WITHOUT useCallback
  const handleClick1 = () => {};
  // Parent re-renders → handleClick1 is NEW object
  // Child gets new onClick prop → re-renders
  
  // WITH useCallback  
  const handleClick2 = useCallback(() => {}, []);
  // Parent re-renders → handleClick2 is SAME object
  // Child gets same onClick prop → doesn't re-render
}
`}
            </pre>
          </details>

          <details style={styles.details}>
            <summary style={styles.summary}>
              Q: Can useCallback create infinite loops?
            </summary>
            <div style={styles.card}>
              <p><strong>Yes, if dependency array is wrong:</strong></p>
              <pre style={styles.code}>
{`// INFINITE LOOP - function recreates every render
function Component() {
  const myFunc = useCallback(() => {}, [myFunc]); // Bad!
  
  useEffect(() => {
    myFunc(); // Runs every time myFunc changes
    // But myFunc depends on itself!
  }, [myFunc]);
}

// SAFE - correct dependencies
function Component() {
  const myFunc = useCallback(() => {}, []); // Never changes
  
  useEffect(() => {
    myFunc(); // Only runs once (on mount)
  }, [myFunc]);
}
`}
              </pre>
            </div>
          </details>

          <details style={styles.details}>
            <summary style={styles.summary}>
              Q: Should I add useCallback to every handler I pass to a child?
            </summary>
            <div style={styles.card}>
              <p><strong>No! Only if:</strong></p>
              <ol style={styles.list}>
                <li>Child is optimized with React.memo</li>
                <li>Handler is expensive or prevents other optimizations</li>
                <li>You've measured and confirmed performance issue</li>
              </ol>
              <p style={{marginTop: '1rem'}}>
                <strong>Over-optimizing</strong> with useCallback adds complexity and can hurt performance if dependencies change frequently.
              </p>
            </div>
          </details>
        </div>
      )}
    </div>
  );
}

// Real-world examples

function ParentChildOptimizationExample() {
  const [parentRenders, setParentRenders] = useState(0);
  const [childRenders, setChildRenders] = useState(0);

  // Without useCallback - new function every render
  const handleClickBad = () => {
    setChildRenders(childRenders + 1);
  };

  // With useCallback - same function
  const handleClickGood = useCallback(() => {
    setChildRenders(childRenders + 1);
  }, [childRenders]);

  return (
    <div style={styles.card}>
      <h4>Example: Parent-Child Optimization</h4>
      <div style={{marginTop: '20px', display: 'flex', gap: '20px', flexWrap: 'wrap' as const}}>
        <div style={{flex: 1, minWidth: '250px', background: '#fff3cd', padding: '15px', borderRadius: '6px'}}>
          <h5 style={{marginTop: 0}}>❌ Without useCallback</h5>
          <p>Parent renders: <strong>{parentRenders}</strong></p>
          <p>Child renders: <strong style={{color: '#dc3545'}}>{childRenders}</strong></p>
          <button 
            onClick={() => setParentRenders(parentRenders + 1)}
            style={{...styles.button, marginRight: '10px'}}
          >
            Force Parent Re-render
          </button>
          <p style={{fontSize: '12px', color: '#666', marginTop: '10px'}}>
            Child re-renders even though handler doesn't change
          </p>
        </div>

        <div style={{flex: 1, minWidth: '250px', background: '#d4edda', padding: '15px', borderRadius: '6px'}}>
          <h5 style={{marginTop: 0}}>✅ With useCallback</h5>
          <p>Parent renders: <strong>{parentRenders}</strong></p>
          <p>Child renders: <strong style={{color: '#28a745'}}>{childRenders}</strong></p>
          <button 
            onClick={() => setParentRenders(parentRenders + 1)}
            style={{...styles.button, marginRight: '10px'}}
          >
            Force Parent Re-render
          </button>
          <p style={{fontSize: '12px', color: '#666', marginTop: '10px'}}>
            Child doesn't re-render (handler reference is stable)
          </p>
        </div>
      </div>

      <pre style={styles.code}>
{`// Without useCallback - new function every render
const handleClick = () => setCount(count + 1);

// With useCallback - same function if deps don't change
const handleClick = useCallback(
  () => setCount(count + 1),
  [count]
);

// If child uses React.memo and gets handleClick as prop:
// Without useCallback: child re-renders
// With useCallback: child doesn't re-render (until count changes)
`}
      </pre>
    </div>
  );
}

function CallbackChainExample() {
  const [value, setValue] = useState('');
  const [result, setResult] = useState('');

  // Step 1: Validate input
  const validate = useCallback((input: string) => {
    return input.length >= 3;
  }, []);

  // Step 2: Transform value
  const transform = useCallback((input: string) => {
    return input.toUpperCase();
  }, []);

  // Step 3: Handle full process
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value;
    setValue(input);
    if (validate(input)) {
      setResult(transform(input));
    } else {
      setResult('');
    }
  }, [validate, transform]);

  return (
    <div style={styles.card}>
      <h4>Example: Callback Chain</h4>
      <p style={{fontSize: '12px', color: '#666', marginBottom: '15px'}}>
        Type 3+ characters to transform to uppercase
      </p>
      <input 
        value={value}
        onChange={handleChange}
        placeholder="Type something..."
        style={styles.input}
      />
      {result && (
        <div style={{marginTop: '15px', padding: '15px', background: '#f0f7ff', borderRadius: '6px'}}>
          <p>Result: <strong style={{color: '#667eea'}}>{result}</strong></p>
        </div>
      )}
      <pre style={styles.code}>
{`const validate = useCallback((input) => input.length >= 3, []);
const transform = useCallback((input) => input.toUpperCase(), []);

const handleChange = useCallback((e) => {
  const input = e.target.value;
  setValue(input);
  if (validate(input)) {
    setResult(transform(input));
  }
}, [validate, transform]); // Dependencies are memoized functions
`}
      </pre>
    </div>
  );
}

function FormHandlerExample() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleFieldChange = useCallback((field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In real app: send to server
    console.log('Form submitted:', formData);
  }, [formData]);

  const handleReset = useCallback(() => {
    setFormData({ name: '', email: '', message: '' });
    setSubmitted(false);
  }, []);

  return (
    <div style={styles.card}>
      <h4>Example: Form Handler with Callbacks</h4>
      <form onSubmit={handleSubmit} style={{marginTop: '15px'}}>
        <input 
          placeholder="Name"
          value={formData.name}
          onChange={(e) => handleFieldChange('name', e.target.value)}
          style={{...styles.input, marginBottom: '10px'}}
        />
        <input 
          placeholder="Email"
          type="email"
          value={formData.email}
          onChange={(e) => handleFieldChange('email', e.target.value)}
          style={{...styles.input, marginBottom: '10px'}}
        />
        <textarea 
          placeholder="Message"
          value={formData.message}
          onChange={(e) => handleFieldChange('message', e.target.value)}
          style={{...styles.input, minHeight: '100px', marginBottom: '10px'}}
        />
        <div style={{display: 'flex', gap: '10px'}}>
          <button type="submit" style={styles.button}>Submit</button>
          <button type="button" onClick={handleReset} style={{...styles.button, background: '#6c757d'}}>
            Reset
          </button>
        </div>
      </form>
      {submitted && (
        <div style={{marginTop: '15px', padding: '15px', background: '#d4edda', borderRadius: '6px'}}>
          <p>✅ Form submitted!</p>
          <pre style={{fontSize: '12px', background: 'white', padding: '10px', borderRadius: '4px'}}>
            {JSON.stringify(formData, null, 2)}
          </pre>
        </div>
      )}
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
  input: { padding: '10px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '14px', width: '100%' },
  button: { padding: '10px 15px', background: '#667eea', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px' },
  details: { marginBottom: '20px', background: '#f9f9f9', padding: '15px', borderRadius: '6px', border: '1px solid #ddd' },
  summary: { cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' as const, color: '#667eea' },
  pitfall: { background: '#fff3cd', padding: '20px', borderRadius: '8px', marginBottom: '15px', borderLeft: '4px solid #ffc107' },
};
