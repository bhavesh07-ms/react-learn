import { useState, useCallback, useEffect, useRef } from 'react';

/**
 * CUSTOM HOOKS - Deep Dive
 * 
 * A custom hook is a JavaScript function that uses React hooks.
 * It lets you extract component logic into reusable functions.
 * 
 * Rules:
 * 1. Name starts with "use" (useHookName)
 * 2. Can only call hooks inside custom hooks
 * 3. Can return anything (state, functions, objects)
 * 4. Each call gets its own isolated state
 */

export function CustomHooksExample() {
  const [activeTab, setActiveTab] = useState<'overview' | 'examples' | 'patterns' | 'pitfalls' | 'qa'>('overview');

  return (
    <div style={styles.container}>
      <h2>🎣 Custom Hooks - Deep Dive</h2>

      {/* Tab Navigation */}
      <div style={styles.tabNav}>
        <button 
          style={{...styles.tabBtn, ...(activeTab === 'overview' ? styles.tabBtnActive : {})}}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          style={{...styles.tabBtn, ...(activeTab === 'examples' ? styles.tabBtnActive : {})}}
          onClick={() => setActiveTab('examples')}
        >
          Real Examples
        </button>
        <button 
          style={{...styles.tabBtn, ...(activeTab === 'patterns' ? styles.tabBtnActive : {})}}
          onClick={() => setActiveTab('patterns')}
        >
          Patterns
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
          <h3>📚 What are Custom Hooks?</h3>
          
          <div style={styles.card}>
            <h4>Definition</h4>
            <p>A JavaScript function that:</p>
            <ul style={styles.list}>
              <li>Starts with "use" (naming convention)</li>
              <li>Calls other hooks (useState, useEffect, etc.)</li>
              <li>Returns state/functions/data</li>
              <li>Can be reused across components</li>
            </ul>
          </div>

          <div style={styles.card}>
            <h4>Why Use Custom Hooks?</h4>
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHeader}>
                  <th style={styles.tableCell}>Problem</th>
                  <th style={styles.tableCell}>Solution</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={styles.tableCell}>Repeating logic in multiple components</td>
                  <td style={styles.tableCell}>Extract into custom hook</td>
                </tr>
                <tr style={{backgroundColor: '#f9f9f9'}}>
                  <td style={styles.tableCell}>Render props / HOC complexity</td>
                  <td style={styles.tableCell}>Use custom hooks (simpler)</td>
                </tr>
                <tr>
                  <td style={styles.tableCell}>Hard to test component logic</td>
                  <td style={styles.tableCell}>Hook logic is just JavaScript</td>
                </tr>
                <tr style={{backgroundColor: '#f9f9f9'}}>
                  <td style={styles.tableCell}>Sharing state without context</td>
                  <td style={styles.tableCell}>Custom hook with useState</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={styles.card}>
            <h4>Simple Example: useCounter</h4>
            <pre style={styles.code}>
{`// Custom hook
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  
  const increment = useCallback(() => setCount(c => c + 1), []);
  const decrement = useCallback(() => setCount(c => c - 1), []);
  const reset = useCallback(() => setCount(initialValue), [initialValue]);
  
  return { count, increment, decrement, reset };
}

// Usage in component
function Counter() {
  const { count, increment, decrement } = useCounter(0);
  
  return (
    <>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </>
  );
}

// Each component gets its own 'count' state
// Can use in multiple components!
`}
            </pre>
          </div>

          <div style={styles.rule}>
            <h4>🎯 Key Point</h4>
            <p><strong>Each component that calls a custom hook gets its own isolated state.</strong></p>
            <p>Hooks don't share state between components - they share logic!</p>
          </div>
        </div>
      )}

      {/* Examples Tab */}
      {activeTab === 'examples' && (
        <div style={styles.section}>
          <h3>🎯 Real-World Examples</h3>

          <UseFormExample />

          <UseFetchExample />

          <UseToggleExample />

          <UseLocalStorageExample />

          <div style={styles.card}>
            <h4>Example: useDebounce (Search Optimization)</h4>
            <pre style={styles.code}>
{`// Custom hook for debouncing
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

// Usage: Search without API call on every keystroke
function SearchUsers() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500); // 500ms delay

  useEffect(() => {
    if (debouncedQuery) {
      // Only API call after user stops typing
      searchAPI(debouncedQuery);
    }
  }, [debouncedQuery]);

  return <input value={query} onChange={(e) => setQuery(e.target.value)} />
}
`}
            </pre>
          </div>
        </div>
      )}

      {/* Patterns Tab */}
      {activeTab === 'patterns' && (
        <div style={styles.section}>
          <h3>📋 Custom Hook Patterns</h3>

          <div style={styles.card}>
            <h4>Pattern 1: Simple State Wrapper</h4>
            <pre style={styles.code}>
{`// Wrap common logic
function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  const toggle = useCallback(() => setValue(v => !v), []);
  return [value, toggle];
}

// Much cleaner in components
const [isOpen, toggle] = useToggle();
`}
            </pre>
          </div>

          <div style={styles.card}>
            <h4>Pattern 2: Async Operations</h4>
            <pre style={styles.code}>
{`function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => setData(data))
      .catch(err => setError(err))
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error };
}

// Clean error handling in component
const { data, loading, error } = useFetch('/api/users');
`}
            </pre>
          </div>

          <div style={styles.card}>
            <h4>Pattern 3: Lifecycle Abstraction</h4>
            <pre style={styles.code}>
{`// Mount/Unmount tracking
function useDidMount() {
  useEffect(() => {
    console.log('Component mounted');
    return () => console.log('Component unmounted');
  }, []);
}

// Run once on mount
function useMountEffect(callback) {
  useEffect(callback, []);
}

// Compare with previous value
function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
}
`}
            </pre>
          </div>

          <div style={styles.rule}>
            <h4>💡 Tips</h4>
            <ul style={styles.list}>
              <li>✅ Always start name with "use"</li>
              <li>✅ Return object for multiple values</li>
              <li>✅ Document dependencies and side effects</li>
              <li>✅ Test hooks with React Testing Library</li>
              <li>❌ Don't call hooks conditionally</li>
            </ul>
          </div>
        </div>
      )}

      {/* Pitfalls Tab */}
      {activeTab === 'pitfalls' && (
        <div style={styles.section}>
          <h3>⚠️ Common Pitfalls</h3>

          <div style={styles.pitfall}>
            <h4>❌ Pitfall 1: Forgetting "use" prefix</h4>
            <pre style={styles.code}>
{`// BAD - doesn't follow convention
function counter() { // No "use"!
  return useState(0);
}

// GOOD - proper naming
function useCounter() {
  return useState(0);
}

// Why? React can't validate hook rules without "use" prefix
`}
            </pre>
          </div>

          <div style={styles.pitfall}>
            <h4>❌ Pitfall 2: Calling hooks conditionally</h4>
            <pre style={styles.code}>
{`// BAD - hook in conditional
function Component({ shouldRender }) {
  if (shouldRender) {
    const [value, setValue] = useState(0); // WRONG!
  }
}

// GOOD - always call hooks
function Component({ shouldRender }) {
  const [value, setValue] = useState(0);
  
  if (shouldRender) {
    return <div>{value}</div>
  }
  return null;
}

// Rule: Hooks must be called in same order every render
`}
            </pre>
          </div>

          <div style={styles.pitfall}>
            <h4>❌ Pitfall 3: Forgetting dependencies</h4>
            <pre style={styles.code}>
{`// BAD - missing dependency
function useFetch(url) {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetch(url).then(r => r.json()).then(setData);
  }, []); // Missing 'url'!
}

// GOOD - include dependencies
function useFetch(url) {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetch(url).then(r => r.json()).then(setData);
  }, [url]); // Includes url
}
`}
            </pre>
          </div>

          <div style={styles.pitfall}>
            <h4>❌ Pitfall 4: Sharing state between components</h4>
            <pre style={styles.code}>
{`// WRONG - trying to share state
// CustomHook.js
let sharedValue = 0;

function useSharedValue() {
  return [sharedValue, (v) => sharedValue = v];
}

// This doesn't work as React state!
// Each component gets same value, no re-render on change

// CORRECT - use context or state management
// If you need shared state, use Context API instead
`}
            </pre>
          </div>

          <div style={styles.rule}>
            <h4>🔴 Remember</h4>
            <ul style={styles.list}>
              <li>❌ Hooks don't share STATE between components</li>
              <li>✅ Hooks share LOGIC</li>
              <li>❌ Can't call hooks conditionally</li>
              <li>✅ Must call same order every render</li>
              <li>❌ Don't create hooks inside components</li>
              <li>✅ Create hooks at module level</li>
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
              Q: How is a custom hook different from a function?
            </summary>
            <pre style={styles.code}>
{`// Regular function - no state
function getDoubled(value) {
  return value * 2;
}

// Custom hook - has state and lifecycle
function useDoubled(initialValue) {
  const [value, setValue] = useState(initialValue);
  const doubled = useMemo(() => value * 2, [value]);
  return { value, setValue, doubled };
}

// Custom hook can:
// ✅ Use useState, useEffect, useRef, etc.
// ✅ Have side effects
// ✅ Call other hooks
// 
// Regular function can't do any of these!
`}
            </pre>
          </details>

          <details style={styles.details}>
            <summary style={styles.summary}>
              Q: Can custom hooks share state between components?
            </summary>
            <div style={styles.card}>
              <p><strong>No, custom hooks don't share state.</strong></p>
              <p>Each component gets its own isolated state:</p>
              <pre style={styles.code}>
{`function useCounter() {
  const [count, setCount] = useState(0);
  return { count, setCount };
}

function Component1() {
  const { count, setCount } = useCounter(); // Own count
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}

function Component2() {
  const { count, setCount } = useCounter(); // Different count!
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}

// Each component has separate count state
// Changing one doesn't affect the other

// To share state: use Context API or state management
`}
              </pre>
            </div>
          </details>

          <details style={styles.details}>
            <summary style={styles.summary}>
              Q: Can I call a custom hook from another custom hook?
            </summary>
            <div style={styles.card}>
              <p><strong>Yes! This is called hook composition.</strong></p>
              <pre style={styles.code}>
{`// Hook 1: Basic counter
function useCounter() {
  const [count, setCount] = useState(0);
  return { count, setCount };
}

// Hook 2: Counter with limits
function useLimitedCounter(max) {
  const { count, setCount } = useCounter(); // Call another hook!
  
  const increment = () => {
    if (count < max) setCount(count + 1);
  };
  
  return { count, increment };
}

// This is powerful for building complex logic!
`}
              </pre>
            </div>
          </details>

          <details style={styles.details}>
            <summary style={styles.summary}>
              Q: When should I create a custom hook?
            </summary>
            <div style={styles.card}>
              <p><strong>Create a custom hook when:</strong></p>
              <ul style={styles.list}>
                <li>✅ Logic is used in multiple components</li>
                <li>✅ Logic is complex (multiple useState/useEffect)</li>
                <li>✅ You want to simplify component code</li>
                <li>✅ You want reusable, testable logic</li>
              </ul>
              <p style={{marginTop: '1rem'}}><strong>Don't create custom hook when:</strong></p>
              <ul style={styles.list}>
                <li>❌ It's used in only one component</li>
                <li>❌ Simple calculation (just do it in component)</li>
                <li>❌ You're "just in case" creating</li>
              </ul>
            </div>
          </details>

          <details style={styles.details}>
            <summary style={styles.summary}>
              Q: How do I test custom hooks?
            </summary>
            <div style={styles.card}>
              <p><strong>Use React Testing Library's renderHook:</strong></p>
              <pre style={styles.code}>
{`import { renderHook, act } from '@testing-library/react';
import { useCounter } from './useCounter';

test('increments counter', () => {
  const { result } = renderHook(() => useCounter());
  
  act(() => {
    result.current.increment();
  });
  
  expect(result.current.count).toBe(1);
});
`}
              </pre>
              <p>This lets you test hook logic isolated from components!</p>
            </div>
          </details>
        </div>
      )}
    </div>
  );
}

// Real-world custom hooks

function UseFormExample() {
  const { values, handleChange, handleSubmit, reset } = useForm(
    { username: '', email: '', password: '' },
    (values) => {
      console.log('Form submitted:', values);
    }
  );

  return (
    <div style={styles.card}>
      <h4>Example 1: useForm Hook</h4>
      <form onSubmit={handleSubmit} style={{marginTop: '15px'}}>
        <input 
          name="username"
          placeholder="Username"
          value={values.username}
          onChange={handleChange}
          style={{...styles.input, marginBottom: '10px'}}
        />
        <input 
          name="email"
          type="email"
          placeholder="Email"
          value={values.email}
          onChange={handleChange}
          style={{...styles.input, marginBottom: '10px'}}
        />
        <input 
          name="password"
          type="password"
          placeholder="Password"
          value={values.password}
          onChange={handleChange}
          style={{...styles.input, marginBottom: '10px'}}
        />
        <div style={{display: 'flex', gap: '10px'}}>
          <button type="submit" style={styles.button}>Submit</button>
          <button type="button" onClick={reset} style={{...styles.button, background: '#6c757d'}}>
            Reset
          </button>
        </div>
      </form>
      <pre style={styles.code}>
{`// Custom hook
function useForm(initialValues, onSubmit) {
  const [values, setValues] = useState(initialValues);
  
  const handleChange = useCallback((e) => {
    setValues(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  }, []);
  
  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    onSubmit(values);
  }, [values, onSubmit]);
  
  const reset = useCallback(() => {
    setValues(initialValues);
  }, [initialValues]);
  
  return { values, handleChange, handleSubmit, reset };
}
`}
      </pre>
    </div>
  );
}

function UseFetchExample() {
  const { data, loading, error } = useFetch('/api/users');

  return (
    <div style={styles.card}>
      <h4>Example 2: useFetch Hook</h4>
      <div style={{marginTop: '15px'}}>
        {loading && <p style={{color: '#667eea'}}>Loading...</p>}
        {error && <p style={{color: '#dc3545'}}>Error: {error}</p>}
        {data && (
          <div>
            <p>✅ Data loaded successfully</p>
            <pre style={{fontSize: '12px', background: 'white', padding: '10px', borderRadius: '4px', maxHeight: '200px', overflow: 'auto'}}>
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        )}
      </div>
      <pre style={styles.code}>
{`function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    
    fetch(url)
      .then(res => res.json())
      .then(data => isMounted && setData(data))
      .catch(err => isMounted && setError(err))
      .finally(() => isMounted && setLoading(false));
    
    return () => { isMounted = false; }; // Cleanup
  }, [url]);

  return { data, loading, error };
}
`}
      </pre>
    </div>
  );
}

function UseToggleExample() {
  const [isOn, toggle] = useToggle(false);

  return (
    <div style={styles.card}>
      <h4>Example 3: useToggle Hook</h4>
      <div style={{marginTop: '15px', textAlign: 'center'}}>
        <div style={{
          fontSize: '2rem',
          fontWeight: 'bold',
          color: isOn ? '#28a745' : '#dc3545',
          marginBottom: '20px'
        }}>
          {isOn ? '✅ ON' : '❌ OFF'}
        </div>
        <button onClick={toggle} style={styles.button}>
          Toggle
        </button>
      </div>
      <pre style={styles.code}>
{`function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  
  const toggle = useCallback(() => {
    setValue(v => !v);
  }, []);
  
  return [value, toggle];
}

// Usage
const [isOn, toggle] = useToggle(false);
`}
      </pre>
    </div>
  );
}

function UseLocalStorageExample() {
  const [savedValue, setSavedValue] = useLocalStorage('myKey', 'initial');

  return (
    <div style={styles.card}>
      <h4>Example 4: useLocalStorage Hook</h4>
      <div style={{marginTop: '15px'}}>
        <input 
          value={savedValue}
          onChange={(e) => setSavedValue(e.target.value)}
          placeholder="Type something..."
          style={styles.input}
        />
        <p style={{marginTop: '10px', fontSize: '12px', color: '#666'}}>
          This value persists even after page reload!
        </p>
        <pre style={{fontSize: '12px', background: '#f0f7ff', padding: '10px', borderRadius: '4px'}}>
          localStorage value: "{savedValue}"
        </pre>
      </div>
      <pre style={styles.code}>
{`function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback((value) => {
    try {
      setStoredValue(value);
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(error);
    }
  }, [key]);

  return [storedValue, setValue];
}
`}
      </pre>
    </div>
  );
}

// Hook implementations

function useForm(initialValues: Record<string, any>, onSubmit: (values: any) => void) {
  const [values, setValues] = useState(initialValues);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setValues(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  }, []);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(values);
  }, [values, onSubmit]);

  const reset = useCallback(() => {
    setValues(initialValues);
  }, [initialValues]);

  return { values, handleChange, handleSubmit, reset };
}

function useFetch(url: string) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    // Mock fetch for demo
    setTimeout(() => {
      if (isMounted) {
        setData({ message: 'Mock data loaded successfully' });
        setLoading(false);
      }
    }, 1000);

    return () => { isMounted = false; };
  }, [url]);

  return { data, loading, error };
}

function useToggle(initialValue: boolean = false): [boolean, () => void] {
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback(() => {
    setValue(v => !v);
  }, []);

  return [value, toggle];
}

function useLocalStorage(key: string, initialValue: string): [string, (value: string) => void] {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = typeof window !== 'undefined' ? localStorage.getItem(key) : null;
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback((value: string) => {
    try {
      setStoredValue(value);
      if (typeof window !== 'undefined') {
        localStorage.setItem(key, JSON.stringify(value));
      }
    } catch (error) {
      console.error(error);
    }
  }, [key]);

  return [storedValue, setValue];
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
