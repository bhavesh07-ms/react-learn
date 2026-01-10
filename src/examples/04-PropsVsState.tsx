import { useState } from 'react';

/**
 * PROPS vs STATE
 * 
 * PROPS:
 * - Data passed FROM parent TO child (one-way)
 * - Read-only (immutable)
 * - Like function parameters
 * 
 * STATE:
 * - Data owned BY the component
 * - Can be changed (mutable)
 * - When state changes, component re-renders
 * - Like component's private memory
 */

export function PropsVsStateExample() {
  const [parentMessage, setParentMessage] = useState('Hello from Parent!');
  const [childCount, setChildCount] = useState(0);

  return (
    <div style={styles.container}>
      <h2>Props vs State</h2>

      <section style={styles.section}>
        <h3>📥 PROPS - Data from Parent</h3>
        <ParentComponent 
          message={parentMessage} 
          onMessageChange={setParentMessage}
        />
      </section>

      <section style={styles.section}>
        <h3>💾 STATE - Component's Own Data</h3>
        <StateExample />
      </section>

      <section style={styles.section}>
        <h3>🎯 Props vs State Comparison</h3>
        <PropsStateComparison />
      </section>

      <section style={styles.section}>
        <h3>🔄 How They Work Together</h3>
        <CommunicationFlow />
      </section>

      <section style={styles.section}>
        <h3>❓ Key Question: Where Should State Live?</h3>
        <StateLocation />
      </section>
    </div>
  );
}

// ============================================================
// PROPS EXAMPLE
// ============================================================

function ParentComponent({ 
  message, 
  onMessageChange 
}: { 
  message: string; 
  onMessageChange: (msg: string) => void;
}) {
  return (
    <div style={styles.box}>
      <h4>Parent Component</h4>
      <p>This is the source of truth for "message"</p>
      <input
        type="text"
        value={message}
        onChange={(e) => onMessageChange(e.target.value)}
        placeholder="Type a message..."
        style={styles.input}
      />
      <p>Current value: <strong>{message}</strong></p>

      <h4 style={{ marginTop: '20px' }}>Passing props to children:</h4>
      <ChildComponent message={message} />
      <ChildComponent message={message} />

      <details style={styles.details}>
        <summary>💡 How Props Work</summary>
        <pre style={styles.code}>
{`// Parent Component
function Parent() {
  const [message, setMessage] = useState('Hello');
  
  return (
    // Props are passed like HTML attributes
    <Child message={message} onUpdate={setMessage} />
  );
}

// Child Component
function Child({ message, onUpdate }) {
  return (
    <div>
      <p>{message}</p>
      {/* ❌ Can't do: message = 'new value' */}
      {/* ✅ Instead: call callback */}
      <button onClick={() => onUpdate('new value')}>
        Update
      </button>
    </div>
  );
}
`}
        </pre>
      </details>
    </div>
  );
}

function ChildComponent({ message }: { message: string }) {
  return (
    <div style={styles.childBox}>
      <h5>Child Component</h5>
      <p>Received prop: <strong>{message}</strong></p>
      <p style={styles.note}>
        ❌ I can't change this prop directly!<br />
        ✅ I can only read it or call parent callback
      </p>
    </div>
  );
}

// ============================================================
// STATE EXAMPLE
// ============================================================

function StateExample() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={styles.box}>
      <h4>State - Component's Private Data</h4>

      <div style={styles.stateItem}>
        <h5>Counter State</h5>
        <p>Count: {count}</p>
        <button 
          onClick={() => setCount(count + 1)}
          style={styles.button}
        >
          Increment
        </button>
        <p style={styles.note}>
          ✅ State CAN be changed by this component
        </p>
      </div>

      <div style={styles.stateItem}>
        <h5>Name State</h5>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name..."
          style={styles.input}
        />
        <p>You entered: {name}</p>
        <p style={styles.note}>
          ✅ State updates cause re-render
        </p>
      </div>

      <div style={styles.stateItem}>
        <h5>Toggle State</h5>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          style={styles.button}
        >
          {isOpen ? 'Close' : 'Open'}
        </button>
        {isOpen && (
          <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#f0f0f0' }}>
            This is shown because isOpen state is true!
          </div>
        )}
        <p style={styles.note}>
          ✅ State changes trigger conditional rendering
        </p>
      </div>

      <details style={styles.details}>
        <summary>💡 How State Works</summary>
        <pre style={styles.code}>
{`function Counter() {
  // useState declares state
  const [count, setCount] = useState(0);

  const handleClick = () => {
    // Update state
    setCount(count + 1);
    // This triggers:
    // 1. New Virtual DOM created
    // 2. React diffs old vs new
    // 3. Only changed parts update in Real DOM
    // 4. Browser re-renders
  };

  return (
    <div>
      <p>{count}</p>
      <button onClick={handleClick}>+</button>
    </div>
  );
}
`}
        </pre>
      </details>
    </div>
  );
}

// ============================================================
// COMPARISON
// ============================================================

function PropsStateComparison() {
  const data = [
    { aspect: 'Definition', props: 'Data from parent', state: 'Data of own component' },
    { aspect: 'Direction', props: 'Parent → Child', state: 'Component itself' },
    { aspect: 'Mutability', props: 'Read-only ❌', state: 'Can change ✅' },
    { aspect: 'Update method', props: 'Parent callback', state: 'setState/setXXX' },
    { aspect: 'Re-render', props: 'Parent re-renders', state: 'Own re-render' },
    { aspect: 'Analogy', props: 'Function parameters', state: 'Local variables' },
    { aspect: 'Usage', props: 'Customize component', state: 'Track changes' },
  ];

  return (
    <table style={styles.table}>
      <thead>
        <tr style={styles.tableHeader}>
          <th style={styles.tableCell}>Aspect</th>
          <th style={styles.tableCell}>Props 📥</th>
          <th style={styles.tableCell}>State 💾</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={idx} style={idx % 2 === 0 ? styles.tableRowEven : {}}>
            <td style={styles.tableCell}><strong>{row.aspect}</strong></td>
            <td style={styles.tableCell}>{row.props}</td>
            <td style={styles.tableCell}>{row.state}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// ============================================================
// COMMUNICATION FLOW
// ============================================================

function CommunicationFlow() {
  return (
    <div style={styles.explanation}>
      <h4>🔄 How Props and State Work Together</h4>

      <div style={styles.flowDiagram}>
        <div style={styles.flowBox}>
          <p style={styles.flowLabel}>Parent Component</p>
          <p>state: user = 'John'</p>
        </div>
        <div style={styles.arrow}>↓ passes as prop</div>
        <div style={styles.flowBox}>
          <p style={styles.flowLabel}>Child Component</p>
          <p>props: user = 'John'</p>
        </div>
        <div style={styles.arrow}>↑ callback function</div>
        <div style={styles.flowBox}>
          <p style={styles.flowLabel}>Parent Component</p>
          <p>state: user = 'Jane'</p>
        </div>
      </div>

      <pre style={styles.code}>
{`// Parent owns the state
function Parent() {
  const [user, setUser] = useState('John');

  return (
    <>
      {/* Pass state as prop */}
      <Child user={user} onUserChange={setUser} />
    </>
  );
}

// Child receives as prop (read-only)
function Child({ user, onUserChange }) {
  return (
    <>
      <p>User: {user}</p>
      {/* Use callback to update parent's state */}
      <button onClick={() => onUserChange('Jane')}>
        Change
      </button>
    </>
  );
}

// Data flow:
// Parent state → Child props → User action → Callback → Parent state
`}
      </pre>
    </div>
  );
}

// ============================================================
// STATE LOCATION
// ============================================================

function StateLocation() {
  return (
    <div style={styles.explanation}>
      <h4>🤔 Where Should State Live?</h4>

      <div style={styles.example}>
        <h5>❌ Wrong: State in wrong component</h5>
        <pre style={styles.code}>
{`// Problem: Sibling 1 wants to use data from Sibling 2
function Parent() {
  return (
    <>
      <Sibling1 /> {/* Has state */}
      <Sibling2 /> {/* Needs data from Sibling1 */}
    </>
  );
}

// Siblings can't communicate directly!
`}
        </pre>
      </div>

      <div style={styles.example}>
        <h5>✅ Correct: Lift state to common parent</h5>
        <pre style={styles.code}>
{`// Solution: Move state to common parent
function Parent() {
  const [sharedData, setSharedData] = useState('');

  return (
    <>
      {/* Pass down as props */}
      <Sibling1 data={sharedData} onChange={setSharedData} />
      <Sibling2 data={sharedData} />
    </>
  );
}

// Now siblings communicate through parent!
`}
        </pre>
      </div>

      <div style={styles.rule}>
        <h5>📌 State Location Rule</h5>
        <p>
          <strong>State should live in the lowest common parent</strong> of all components that need it.
        </p>
        <ul style={styles.list}>
          <li>Only 1 component needs it? → Keep state in that component</li>
          <li>Multiple components need it? → Lift state to parent</li>
          <li>Many components need it? → Use Context or Redux</li>
        </ul>
      </div>
    </div>
  );
}

// ============================================================
// STYLES
// ============================================================

const styles = {
  container: { padding: '20px', maxWidth: '1000px', margin: '20px auto' },
  section: { marginBottom: '30px', paddingBottom: '20px', borderBottom: '2px solid #eee' },
  box: { padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '4px' },
  childBox: { padding: '10px', backgroundColor: '#fff', border: '2px solid #007bff', borderRadius: '4px', marginTop: '10px' },
  input: { padding: '8px', fontSize: '14px', borderRadius: '4px', border: '1px solid #ddd', width: '100%', marginTop: '10px' },
  button: { padding: '8px 16px', cursor: 'pointer', borderRadius: '4px', border: '1px solid #007bff', backgroundColor: '#007bff', color: 'white' },
  details: { marginTop: '10px', padding: '10px', backgroundColor: '#f0f7ff', borderRadius: '4px' },
  code: { fontFamily: 'monospace', fontSize: '12px', backgroundColor: '#fff', padding: '10px', overflow: 'auto', borderRadius: '4px' },
  note: { fontSize: '13px', color: '#666', fontStyle: 'italic', marginTop: '10px' },
  stateItem: { padding: '15px', backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '15px' },
  table: { width: '100%', borderCollapse: 'collapse' as const },
  tableHeader: { backgroundColor: '#007bff', color: 'white' },
  tableCell: { padding: '12px', textAlign: 'left' as const, borderBottom: '1px solid #ddd' },
  tableRowEven: { backgroundColor: '#f9f9f9' },
  explanation: { padding: '15px', backgroundColor: '#f0f7ff', borderRadius: '4px' },
  flowDiagram: { margin: '20px 0', textAlign: 'center' as const },
  flowBox: { padding: '15px', backgroundColor: 'white', border: '2px solid #007bff', borderRadius: '4px', marginBottom: '10px', display: 'inline-block', minWidth: '200px' },
  flowLabel: { fontWeight: 'bold', marginBottom: '10px' },
  arrow: { fontSize: '20px', margin: '10px 0' },
  example: { padding: '15px', backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '4px', marginTop: '10px' },
  rule: { padding: '15px', backgroundColor: '#e6ffe6', borderLeft: '4px solid #00aa00', borderRadius: '4px', marginTop: '15px' },
  list: { marginLeft: '20px', lineHeight: '1.8' },
};
