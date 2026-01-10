import { useState } from 'react';

/**
 * VIRTUAL DOM EXPLANATION
 * 
 * What React does behind the scenes:
 * 1. User clicks button
 * 2. React creates NEW Virtual DOM with updated state
 * 3. React compares (diffs) old Virtual DOM vs new Virtual DOM
 * 4. React only updates the REAL DOM elements that changed
 * 5. Browser re-renders only those elements (FAST!)
 * 
 * Without Virtual DOM (jQuery):
 * - Every DOM update triggers browser reflow/repaint
 * - 100 updates = 100 reflows (SLOW!)
 * 
 * With Virtual DOM (React):
 * - All updates happen in memory (Virtual DOM = JavaScript objects, FAST!)
 * - React batches all changes
 * - Only final changes applied to Real DOM (MINIMAL updates)
 */

export function VirtualDOMExample() {
  const [items, setItems] = useState([
    { id: 1, name: 'React', completed: false },
    { id: 2, name: 'Virtual DOM', completed: false },
    { id: 3, name: 'Reconciliation', completed: false },
  ]);

  const toggleItem = (id:any) => {
    // State changes trigger:
    // 1. New render (function runs again)
    // 2. New Virtual DOM created
    // 3. Diffing happens (React compares old vs new)
    // 4. Only changed items update in Real DOM
    
    setItems(items.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const addItem = () => {
    const newId = Math.max(...items.map(i => i.id), 0) + 1;
    setItems([...items, { id: newId, name: `New Item ${newId}`, completed: false }]);
  };

  return (
    <div style={styles.container}>
      <h2>Virtual DOM Example</h2>
      <p style={styles.explanation}>
        When you click items or add a new one, React updates the Virtual DOM in memory first,
        diffs it with the old one, then updates ONLY the changed elements in the Real DOM.
        This is much faster than directly manipulating the DOM!
      </p>

      <button onClick={addItem} style={styles.button}>
        + Add Item
      </button>

      <ul style={styles.list}>
        {items.map(item => (
          <li
            key={item.id}
            style={{
              ...styles.listItem,
              textDecoration: item.completed ? 'line-through' : 'none',
              backgroundColor: item.completed ? '#f0f0f0' : 'white',
            }}
            onClick={() => toggleItem(item.id)}
          >
            {item.name}
          </li>
        ))}
      </ul>

      <details style={styles.details}>
        <summary>📊 What happens internally:</summary>
        <pre style={styles.code}>
{`When you toggle an item:

1. OLD Virtual DOM (in React's memory):
   {id: 1, name: 'React', completed: false}
   {id: 2, name: 'Virtual DOM', completed: false}
   {id: 3, name: 'Reconciliation', completed: false}

2. NEW Virtual DOM (after state change):
   {id: 1, name: 'React', completed: true}  ← CHANGED
   {id: 2, name: 'Virtual DOM', completed: false}
   {id: 3, name: 'Reconciliation', completed: false}

3. DIFFING (React compares):
   Only item #1 changed! ✅

4. REAL DOM UPDATE:
   Update only item #1's styles (FAST!)
   Leave items #2 and #3 alone
`}
        </pre>
      </details>
    </div>
  );
}

const styles = {
  container: { padding: '20px', maxWidth: '600px', margin: '20px auto' },
  explanation: { color: '#666', fontStyle: 'italic' },
  button: { padding: '10px 20px', marginBottom: '20px', cursor: 'pointer' },
  list: { listStyle: 'none', padding: 0 },
  listItem: {
    padding: '10px',
    margin: '5px 0',
    border: '1px solid #ddd',
    cursor: 'pointer',
    borderRadius: '4px',
    transition: 'all 0.2s',
  },
  details: { marginTop: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '4px' },
  code: { backgroundColor: '#fff', padding: '10px', overflow: 'auto', fontSize: '12px' },
};
