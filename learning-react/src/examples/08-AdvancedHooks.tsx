import { useState, useRef, useMemo, useCallback, createContext, useContext } from 'react';

/**
 * ADVANCED HOOKS DEEP DIVE
 * 
 * useRef: Access DOM directly or store mutable value that doesn't cause re-render
 * useMemo: Memoize expensive computations
 * useCallback: Memoize function to prevent unnecessary child re-renders
 * useContext: Share data across component tree without prop drilling
 */

// Create a theme context for demonstration
const ThemeContext = createContext({ theme: 'light', toggleTheme: () => {} });

export function AdvancedHooksExample() {
  return (
    <div style={styles.container}>
      <h2>🎣 Advanced Hooks Deep Dive</h2>

      <section style={styles.section}>
        <h3>📍 useRef - Access DOM & Store Values</h3>
        <p style={styles.description}>
          useRef gives direct access to DOM and stores mutable values without re-renders
        </p>
        <UseRefExample />
      </section>

      <section style={styles.section}>
        <h3>💾 useMemo - Memoize Expensive Computations</h3>
        <p style={styles.description}>
          Prevent expensive calculations from running on every render
        </p>
        <UseMemoExample />
      </section>

      <section style={styles.section}>
        <h3>🔗 useCallback - Memoize Functions</h3>
        <p style={styles.description}>
          Keep function reference stable to prevent child re-renders
        </p>
        <UseCallbackExample />
      </section>

      <section style={styles.section}>
        <h3>🌍 useContext - Share Data Globally</h3>
        <p style={styles.description}>
          Avoid prop drilling by sharing context across component tree
        </p>
        <UseContextExample />
      </section>

      <section style={styles.section}>
        <h3>🎯 Combining All Hooks - Real-World App</h3>
        <p style={styles.description}>
          Complex component using all hooks together
        </p>
        <ComplexAppExample />
      </section>
    </div>
  );
}

// ============================================================
// useRef EXAMPLE
// ============================================================

function UseRefExample() {
  const inputRef = useRef<HTMLInputElement>(null);
  const countRef = useRef(0);
  const [renderCount, setRenderCount] = useState(0);

  const handleFocusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
      inputRef.current.value = 'Focused!';
    }
  };

  const incrementRefCount = () => {
    countRef.current += 1;
    console.log('Ref count (no re-render):', countRef.current);
  };

  const triggerRender = () => {
    setRenderCount(renderCount + 1);
  };

  return (
    <div style={styles.example}>
      <div style={styles.exampleSection}>
        <h4>Use Case 1: Direct DOM Access</h4>
        <input
          ref={inputRef}
          type="text"
          placeholder="I can be focused from outside!"
          style={styles.input}
        />
        <button onClick={handleFocusInput} style={styles.button}>
          Focus & Set Value
        </button>
        <p style={styles.note}>
          ✅ Access input directly with ref, no state needed
        </p>
      </div>

      <div style={styles.exampleSection}>
        <h4>Use Case 2: Store Mutable Value (No Re-render)</h4>
        <div style={styles.box}>
          <p>Ref Count (doesn't cause re-render): {countRef.current}</p>
          <p>Render Count: {renderCount}</p>
        </div>
        <button onClick={incrementRefCount} style={styles.button}>
          Increment Ref (No Re-render)
        </button>
        <button onClick={triggerRender} style={styles.button}>
          Trigger Re-render
        </button>
        <p style={styles.note}>
          ✅ Ref updates don't cause re-renders (good for tracking values)
        </p>
      </div>

      <details style={styles.details}>
        <summary>📖 When to use useRef</summary>
        <pre style={styles.code}>
{`// Use ref for:
✅ Focus input/button
✅ Trigger animations
✅ Integrate with 3rd party libraries
✅ Store previous values
✅ Timer IDs

// Don't use ref for:
❌ Things you can do with state
❌ Rendering-related data
❌ Derived values

// useRef vs useState:
useRef:
  • Doesn't cause re-render
  • Mutable (.current)
  • Persists across renders
  • Returns same object every time

useState:
  • Causes re-render
  • Immutable (must use setter)
  • Fresh on each render
  • Returns [value, setter]
`}
        </pre>
      </details>
    </div>
  );
}

// ============================================================
// useMemo EXAMPLE
// ============================================================

function UseMemoExample() {
  const [count, setCount] = useState(0);
  const [numbers, setNumbers] = useState([1, 2, 3, 4, 5]);

  // ❌ WITHOUT useMemo - recalculates every time
  const sumWithoutMemo = numbers.reduce((a, b) => a + b, 0);

  // ✅ WITH useMemo - only recalculates when numbers changes
  const sumWithMemo = useMemo(() => {
    console.log('Calculating sum (expensive!)');
    return numbers.reduce((a, b) => a + b, 0);
  }, [numbers]); // Only recalculate when numbers changes

  const expensiveCalculation = useMemo(() => {
    console.log('Running expensive calculation...');
    // Simulate expensive operation
    let result = 0;
    for (let i = 0; i < 1000000000; i++) {
      result += i;
    }
    return result;
  }, []); // Only run once on mount

  return (
    <div style={styles.example}>
      <div style={styles.exampleSection}>
        <h4>Preventing Unnecessary Recalculation</h4>
        <div style={styles.box}>
          <p>Count: {count}</p>
          <p>Sum of numbers: {sumWithMemo}</p>
          <p style={styles.hint}>
            Click increment count - sum won't recalculate (check console)
          </p>
        </div>
        <button onClick={() => setCount(count + 1)} style={styles.button}>
          Increment Count
        </button>
        <button onClick={() => setNumbers([...numbers, Math.random()])} style={styles.button}>
          Add Number
        </button>
      </div>

      <div style={styles.exampleSection}>
        <h4>Expensive Calculation Cached</h4>
        <div style={styles.box}>
          <p>Expensive result: {(expensiveCalculation / 1e9).toFixed(1)} billion</p>
          <p style={styles.hint}>
            ✅ Only calculated once on mount (memoized)
          </p>
        </div>
      </div>

      <details style={styles.details}>
        <summary>📖 useMemo Performance</summary>
        <pre style={styles.code}>
{`// WITHOUT useMemo - recalculates every render
const sum = numbers.reduce((a, b) => a + b, 0);
// Every render → calculation runs → slower

// WITH useMemo - only recalculates on dependency change
const sum = useMemo(() => {
  return numbers.reduce((a, b) => a + b, 0);
}, [numbers]);
// Dependency not changed → return cached value → faster!

// When to use useMemo:
✅ Expensive calculations (sorting, filtering, etc.)
✅ Creating objects passed to child components
✅ Heavy computations run on every render

// Don't overuse:
❌ Simple calculations (not worth the overhead)
❌ Small lists
❌ Micro-optimizations

// Rule of thumb:
Only use if calculation noticeably slows down rendering
`}
        </pre>
      </details>
    </div>
  );
}

// ============================================================
// useCallback EXAMPLE
// ============================================================

function UseCallbackExample() {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState(['Item 1', 'Item 2', 'Item 3']);

  // ❌ WITHOUT useCallback - new function every render
  const handleAddItemWithout = () => {
    setItems([...items, `Item ${items.length + 1}`]);
  };

  // ✅ WITH useCallback - same function reference, unless items changes
  const handleAddItemWith = useCallback(() => {
    setItems(prevItems => [...prevItems, `Item ${prevItems.length + 1}`]);
  }, []); // Using updater function, no dependencies needed

  return (
    <div style={styles.example}>
      <div style={styles.exampleSection}>
        <h4>Function Memoization</h4>
        <div style={styles.box}>
          <p>Count: {count}</p>
          <p>Items: {items.length}</p>
        </div>
        <button onClick={() => setCount(count + 1)} style={styles.button}>
          Increment Count
        </button>
        <button onClick={handleAddItemWith} style={styles.button}>
          Add Item
        </button>
        <p style={styles.hint}>
          ✅ handleAddItemWith keeps same reference (stable)
        </p>
      </div>

      <div style={styles.exampleSection}>
        <h4>Passing to Child Components</h4>
        <p style={styles.note}>
          When callback reference is stable, child components don't re-render unnecessarily
        </p>
        <CallbackChildComponent callback={handleAddItemWith} label="Child using useCallback" />
        <CallbackChildComponent callback={handleAddItemWithout} label="Child without useCallback (re-renders)" />
      </div>

      <details style={styles.details}>
        <summary>📖 useCallback Deep Dive</summary>
        <pre style={styles.code}>
{`// WITHOUT useCallback
const handleClick = () => {
  console.log(count);
};
// New function every render! ❌
// If passed to memo child → child re-renders

// WITH useCallback  
const handleClick = useCallback(() => {
  console.log(count);
}, [count]);
// Same function reference (unless count changes) ✅
// If passed to memo child → child won't re-render

// Key insight:
// Objects in JavaScript are compared by reference
// Function1 !== Function1 (new function)
// const fn = ...
// fn === fn (same reference)

// When to use useCallback:
✅ Passing functions to memo'd children
✅ Functions used in dependency array of useEffect
✅ Callbacks passed to performance-critical children

// Don't use for:
❌ Simple event handlers
❌ Functions not passed to children
❌ If you're not optimizing performance
`}
        </pre>
      </details>
    </div>
  );
}

function CallbackChildComponent({ callback, label }: { callback: () => void; label: string }) {
  const [renderCount, setRenderCount] = useState(0);

  return (
    <div style={styles.childComponent}>
      <p><strong>{label}</strong></p>
      <p>Rendered {renderCount} times</p>
      <button onClick={() => { setRenderCount(renderCount + 1); callback(); }} style={styles.smallButton}>
        Click Me
      </button>
    </div>
  );
}

// ============================================================
// useContext EXAMPLE
// ============================================================

function UseContextExample() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div style={{
        ...styles.example,
        backgroundColor: theme === 'light' ? '#fff' : '#333',
        color: theme === 'light' ? '#000' : '#fff',
      }}>
        <div style={styles.exampleSection}>
          <h4>Theme Context without Prop Drilling</h4>
          <p style={styles.hint}>
            ✅ No need to pass theme through every component!
          </p>
        </div>

        <NestedComponent level={1} />
      </div>
    </ThemeContext.Provider>
  );
}

function NestedComponent({ level }: { level: number }) {
  const { theme, toggleTheme } = useContext(ThemeContext);

  if (level > 3) return null;

  return (
    <div style={{
      ...styles.nestedBox,
      backgroundColor: theme === 'light' ? '#f0f0f0' : '#555',
      marginLeft: `${level * 20}px`,
    }}>
      <p><strong>Level {level} Component</strong></p>
      <p>Current theme: {theme}</p>
      <button onClick={toggleTheme} style={styles.button}>
        Toggle Theme
      </button>

      {level === 1 && (
        <p style={styles.note}>
          ✅ Can access theme at any nesting level without prop drilling
        </p>
      )}

      <NestedComponent level={level + 1} />
    </div>
  );
}

// ============================================================
// COMPLEX REAL-WORLD EXAMPLE
// ============================================================

function ComplexAppExample() {
  const [todos, setTodos] = useState<{ id: number; text: string; done: boolean }[]>([
    { id: 1, text: 'Learn useRef', done: false },
    { id: 2, text: 'Learn useMemo', done: true },
    { id: 3, text: 'Learn useCallback', done: false },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);

  // Memoize expensive filter operation
  const completedCount = useMemo(() => {
    console.log('Calculating completed count...');
    return todos.filter(t => t.done).length;
  }, [todos]);

  // Memoize add todo function
  const addTodo = useCallback(() => {
    const text = inputRef.current?.value;
    if (!text) return;

    setTodos([...todos, { id: Date.now(), text, done: false }]);
    if (inputRef.current) inputRef.current.value = '';
  }, [todos]);

  // Memoize toggle function
  const toggleTodo = useCallback((id: number) => {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }, [todos]);

  return (
    <div style={styles.complexExample}>
      <h4>📝 Todo App (All Hooks Combined)</h4>

      <div style={styles.inputGroup}>
        <input
          ref={inputRef}
          type="text"
          placeholder="Add a todo..."
          style={styles.input}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        />
        <button onClick={addTodo} style={styles.button}>
          Add
        </button>
      </div>

      <div style={styles.stats}>
        <p>Total: {todos.length}</p>
        <p>Completed: {completedCount}</p>
      </div>

      <ul style={styles.todoList}>
        {todos.map(todo => (
          <li
            key={todo.id}
            style={{
              ...styles.todoItem,
              textDecoration: todo.done ? 'line-through' : 'none',
              opacity: todo.done ? 0.6 : 1,
            }}
          >
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => toggleTodo(todo.id)}
              style={{ marginRight: '10px' }}
            />
            {todo.text}
          </li>
        ))}
      </ul>

      <details style={styles.details}>
        <summary>📖 All hooks working together:</summary>
        <pre style={styles.code}>
{`useRef: inputRef
  • Access input value directly
  • Focus management

useMemo: completedCount
  • Expensive filtering operation
  • Only recalculate when todos change

useCallback: addTodo, toggleTodo
  • Stable function references
  • If passed to child, child won't re-render unnecessarily

useState: todos
  • Manage todo list state
  • Trigger re-renders on update
`}
        </pre>
      </details>
    </div>
  );
}

const styles = {
  container: { padding: '20px', maxWidth: '1000px', margin: '20px auto' },
  section: { marginBottom: '30px', paddingBottom: '20px', borderBottom: '2px solid #eee' },
  description: { color: '#666', fontStyle: 'italic', marginBottom: '15px' },
  example: { padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px' },
  exampleSection: { marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid #ddd' },
  box: { padding: '15px', backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '10px' },
  button: { padding: '8px 16px', margin: '5px 5px 5px 0', cursor: 'pointer', borderRadius: '4px', border: 'none', backgroundColor: '#007bff', color: 'white' },
  smallButton: { padding: '6px 12px', margin: '5px 5px 5px 0', cursor: 'pointer', borderRadius: '4px', border: 'none', backgroundColor: '#28a745', color: 'white', fontSize: '12px' },
  input: { padding: '8px', fontSize: '14px', borderRadius: '4px', border: '1px solid #ddd', width: '100%', maxWidth: '300px', marginBottom: '10px' },
  note: { color: '#666', fontStyle: 'italic', fontSize: '13px', marginTop: '10px' },
  hint: { color: '#0066cc', fontStyle: 'italic', fontSize: '13px' },
  details: { marginTop: '15px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '4px' },
  code: { fontFamily: 'monospace', fontSize: '12px', backgroundColor: 'white', padding: '10px', overflow: 'auto', borderRadius: '4px', lineHeight: '1.5' },
  childComponent: { padding: '10px', backgroundColor: '#ffe6e6', border: '1px solid #ff0000', borderRadius: '4px', marginTop: '10px' },
  nestedBox: { padding: '15px', borderRadius: '4px', marginTop: '10px', border: '1px solid #ddd' },
  inputGroup: { display: 'flex', gap: '10px', marginBottom: '15px' },
  stats: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px' },
  todoList: { listStyle: 'none', padding: 0 },
  todoItem: { padding: '10px', backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '8px', display: 'flex', alignItems: 'center' },
  complexExample: { padding: '20px', backgroundColor: 'white', border: '2px solid #007bff', borderRadius: '8px' },
};
