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
  const [activeTab, setActiveTab] = useState<'basics' | 'comparison' | 'together' | 'sibling'>('basics');

  return (
    <div style={styles.container}>
      <h2>Props vs State</h2>

      {/* Tab Navigation */}
      <div style={styles.tabNavigation}>
        <button 
          onClick={() => setActiveTab('basics')}
          style={{...styles.tabButton, ...(activeTab === 'basics' ? styles.tabButtonActive : {})}}
        >
          Basics
        </button>
        <button 
          onClick={() => setActiveTab('comparison')}
          style={{...styles.tabButton, ...(activeTab === 'comparison' ? styles.tabButtonActive : {})}}
        >
          Comparison
        </button>
        <button 
          onClick={() => setActiveTab('together')}
          style={{...styles.tabButton, ...(activeTab === 'together' ? styles.tabButtonActive : {})}}
        >
          Together
        </button>
        <button 
          onClick={() => setActiveTab('sibling')}
          style={{...styles.tabButton, ...(activeTab === 'sibling' ? styles.tabButtonActive : {})}}
        >
          Sibling Communication
        </button>
      </div>

      {activeTab === 'basics' && (
        <>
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
        </>
      )}

      {activeTab === 'comparison' && (
        <section style={styles.section}>
          <h3>🎯 Props vs State Comparison</h3>
          <PropsStateComparison />
        </section>
      )}

      {activeTab === 'together' && (
        <>
          <section style={styles.section}>
            <h3>🔄 How They Work Together</h3>
            <CommunicationFlow />
          </section>

          <section style={styles.section}>
            <h3>❓ Key Question: Where Should State Live?</h3>
            <StateLocation />
          </section>
        </>
      )}

      {activeTab === 'sibling' && (
        <section style={styles.section}>
          <h3>👥 Real-World: Sibling Communication</h3>
          <p style={styles.description}>
            How siblings communicate through parent state
          </p>
          <SiblingCommunicationExample />
        </section>
      )}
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
  tabNavigation: { display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' as const },
  tabButton: { padding: '10px 15px', cursor: 'pointer', border: '1px solid #ddd', backgroundColor: '#fff', borderRadius: '4px', fontSize: '14px', transition: 'all 0.2s' },
  tabButtonActive: { backgroundColor: '#007bff', color: 'white', borderColor: '#0056b3' },
  siblingContainer: { marginTop: '20px' },
  siblingLayout: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' as const, marginTop: '20px' },
  sibling: { flex: '1', minWidth: '250px', padding: '15px', border: '2px solid #0066cc', borderRadius: '8px', backgroundColor: '#f0f7ff' },
  siblingContent: { display: 'flex', flexDirection: 'column' as const, gap: '10px' },
  siblingInput: { padding: '8px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' },
  siblingButton: { padding: '8px 12px', backgroundColor: '#0066cc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  messageBox: { backgroundColor: 'white', padding: '12px', borderRadius: '4px', border: '1px solid #ddd' },
  messageText: { fontSize: '16px', color: '#0066cc', fontWeight: 'bold' },
  siblingDiagram: { marginTop: '20px', padding: '15px', backgroundColor: '#fff9e6', borderRadius: '4px', borderLeft: '4px solid #ffc107' },
  bestPractice: { marginTop: '20px', padding: '15px', backgroundColor: '#f0fdf4', borderRadius: '4px', borderLeft: '4px solid #16a34a' },
  flowDiagram: { margin: '20px 0', textAlign: 'center' as const },
  flowBox: { padding: '15px', backgroundColor: 'white', border: '2px solid #007bff', borderRadius: '4px', marginBottom: '10px', display: 'inline-block', minWidth: '200px' },
  flowLabel: { fontWeight: 'bold', marginBottom: '10px' },
  arrow: { fontSize: '20px', margin: '10px 0' },
  example: { padding: '15px', backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '4px', marginTop: '10px' },
  rule: { padding: '15px', backgroundColor: '#e6ffe6', borderLeft: '4px solid #00aa00', borderRadius: '4px', marginTop: '15px' },
  list: { marginLeft: '20px', lineHeight: '1.8' },
  description: { color: '#666', fontStyle: 'italic' },
};

// ============================================================
// SIBLING COMMUNICATION
// ============================================================

function SiblingCommunicationExample() {
  const [message, setMessage] = useState('Hello from Sibling A!');
  const [userInput, setUserInput] = useState('');

  return (
    <div style={styles.explanation}>
      <div style={styles.siblingContainer}>
        <h4>📊 Real-World: Chat Between Siblings</h4>
        <p style={styles.note}>
          Sibling 1 sends message → Parent receives → Sibling 2 displays
        </p>

        <div style={styles.siblingLayout}>
          <SiblingA 
            onSendMessage={setMessage}
            userInput={userInput}
            setUserInput={setUserInput}
          />
          <div style={styles.arrow}>↔️</div>
          <SiblingB 
            message={message}
          />
        </div>
      </div>

      <div style={styles.siblingDiagram}>
        <h4>Data Flow Diagram</h4>
        <pre style={styles.code}>
{`                    Parent Component
                   (owns message state)
                           ↓
                    ┌───────┴───────┐
                    ↓               ↓
              Sibling A         Sibling B
            (sends message)  (receives message)
                    
Step 1: User types in Sibling A
Step 2: Sibling A calls onSendMessage(newMessage)
Step 3: Parent updates message state
Step 4: Parent re-renders
Step 5: Sibling B receives new message as prop
Step 6: Sibling B displays the message
`}
        </pre>
      </div>

      <details style={styles.details}>
        <summary>📖 Why siblings can't talk directly</summary>
        <pre style={styles.code}>
{`❌ WRONG - Siblings trying to communicate:

function SiblingA() {
  return <button onClick={() => siblingB.setState(...)}>
    Send // Can't access sibling!
  </button>
}

function SiblingB() {
  // Can't receive message from SiblingA
}

✅ CORRECT - Communicate through parent:

function Parent() {
  const [message, setMessage] = useState('');
  
  return <>
    // Pass setMessage to A so it can send
    <SiblingA onSend={setMessage} />
    // Pass message to B so it can receive
    <SiblingB message={message} />
  </>
}

Key Principle:
"Lift state to the lowest common parent"
`}
        </pre>
      </details>

      <div style={styles.bestPractice}>
        <h4>🎯 Best Practice Pattern</h4>
        <pre style={styles.code}>
{`// Level 1: Shared state lives at parent
function Parent() {
  const [data, setData] = useState('');

  return <>
    {/* Pass down callback for child to update state */}
    <ChildA onUpdate={setData} />
    {/* Pass down state for child to read */}
    <ChildB data={data} />
  </>
}

// Level 2: Sender sibling
function ChildA({ onUpdate }) {
  return <button onClick={() => onUpdate('new value')}>
    Send
  </button>
}

// Level 3: Receiver sibling
function ChildB({ data }) {
  return <div>Received: {data}</div>
}
`}
        </pre>
      </div>
    </div>
  );
}

function SiblingA({ onSendMessage, userInput, setUserInput }: 
  { onSendMessage: (msg: string) => void; userInput: string; setUserInput: (val: string) => void }) {
  const handleSend = () => {
    if (userInput.trim()) {
      onSendMessage(userInput);
      setUserInput('');
    }
  };

  return (
    <div style={styles.sibling}>
      <h4>👤 Sibling A (Sender)</h4>
      <div style={styles.siblingContent}>
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Type a message..."
          style={styles.siblingInput}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        />
        <button onClick={handleSend} style={styles.siblingButton}>
          Send to Sibling B
        </button>
      </div>
    </div>
  );
}

function SiblingB({ message }: { message: string }) {
  return (
    <div style={styles.sibling}>
      <h4>👤 Sibling B (Receiver)</h4>
      <div style={styles.siblingContent}>
        <div style={styles.messageBox}>
          <p><strong>Received Message:</strong></p>
          <p style={styles.messageText}>"{message}"</p>
        </div>
      </div>
    </div>
  );
}
