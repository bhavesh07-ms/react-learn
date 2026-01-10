import { useState } from 'react';

/**
 * FUNCTIONAL vs CLASS COMPONENTS
 * 
 * Class Components (Old Way):
 * - More verbose
 * - "this" keyword confusion
 * - Lifecycle methods scattered
 * - Hard to reuse logic
 * 
 * Functional Components + Hooks (New Way):
 * - Simpler, cleaner code
 * - No "this" confusion
 * - Hooks organize logic by concern
 * - Easy to reuse with custom hooks
 * 
 * Modern React uses Functional + Hooks!
 */

export function ComponentComparison() {
  return (
    <div style={styles.container}>
      <h2>Functional vs Class Components</h2>

      <section style={styles.section}>
        <h3>❌ Class Component (Old Way)</h3>
        <ClassComponentExample />
      </section>

      <section style={styles.section}>
        <h3>✅ Functional Component (Modern Way)</h3>
        <FunctionalComponentExample />
      </section>

      <section style={styles.section}>
        <h3>📊 Side-by-Side Comparison</h3>
        <ComparisonTable />
      </section>

      <section style={styles.section}>
        <h3>🎣 Why Hooks Replaced Classes</h3>
        <HooksVsClasses />
      </section>
    </div>
  );
}

function ClassComponentExample() {
  return (
    <div style={styles.codeBlock}>
      <pre style={styles.code}>
{`class CounterClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  // Lifecycle method - runs when component mounts
  componentDidMount() {
    console.log('Component mounted');
    // Subscribe to events
    window.addEventListener('resize', this.handleResize);
  }

  // Lifecycle method - runs when component unmounts
  componentWillUnmount() {
    console.log('Component unmounting');
    // Unsubscribe - EASY TO FORGET!
    window.removeEventListener('resize', this.handleResize);
  }

  handleResize = () => {
    console.log('Window resized');
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Increment
        </button>
      </div>
    );
  }
}`}
      </pre>

      <details style={styles.details}>
        <summary>🔴 Problems with this approach:</summary>
        <ul style={styles.list}>
          <li><strong>Verbose:</strong> More boilerplate code</li>
          <li><strong>"this" confusion:</strong> What does "this" refer to?</li>
          <li><strong>Lifecycle fragmentation:</strong> Related code split across methods</li>
          <li><strong>Hard to reuse logic:</strong> No good way to share stateful logic</li>
          <li><strong>Large components:</strong> Multiple concerns in one class</li>
        </ul>
      </details>
    </div>
  );
}

function FunctionalComponentExample() {
  // This component is displayed live!
  const [count, setCount] = useState(0);

  return (
    <div style={styles.codeBlock}>
      <pre style={styles.code}>
{`function CounterFunctional() {
  // useState is a Hook - declares state
  const [count, setCount] = useState(0);

  // useEffect is a Hook - handles side effects
  useEffect(() => {
    console.log('Component mounted or count changed');
    
    // Subscribe
    window.addEventListener('resize', handleResize);

    // Cleanup function - runs when effect runs again or component unmounts
    return () => {
      console.log('Cleanup: removing listener');
      window.removeEventListener('resize', handleResize);
    };
  }, [count]); // Dependency array: run when count changes

  const handleResize = () => {
    console.log('Window resized');
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}`}
      </pre>

      <div style={styles.liveExample}>
        <p>📊 Live Demo:</p>
        <div style={{ padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
          <p>Count: {count}</p>
          <button
            onClick={() => setCount(count + 1)}
            style={{ padding: '8px 16px', cursor: 'pointer' }}
          >
            Increment
          </button>
        </div>
      </div>

      <details style={styles.details}>
        <summary>✅ Advantages of this approach:</summary>
        <ul style={styles.list}>
          <li><strong>Cleaner:</strong> Less boilerplate</li>
          <li><strong>No "this":</strong> Just regular JavaScript</li>
          <li><strong>Logic organized:</strong> Related setup/cleanup together</li>
          <li><strong>Easy cleanup:</strong> Return function handles it</li>
          <li><strong>Reusable:</strong> Custom hooks share logic easily</li>
          <li><strong>Smaller bundle:</strong> Less code</li>
        </ul>
      </details>
    </div>
  );
}

function ComparisonTable() {
  const comparisons = [
    { aspect: 'Code Length', classComp: 'Longer', funcComp: 'Shorter' },
    { aspect: 'State Management', classComp: 'this.state', funcComp: 'useState' },
    { aspect: 'Side Effects', classComp: 'Lifecycle methods', funcComp: 'useEffect' },
    { aspect: 'Logic Organization', classComp: 'By lifecycle', funcComp: 'By feature' },
    { aspect: '"this" keyword', classComp: '❌ Confusing', funcComp: '✅ Not needed' },
    { aspect: 'Reusable Logic', classComp: 'Hard (mixins)', funcComp: 'Easy (custom hooks)' },
    { aspect: 'Learning Curve', classComp: 'Steep', funcComp: 'Gentle' },
    { aspect: 'Modern React', classComp: '❌ Legacy', funcComp: '✅ Preferred' },
  ];

  return (
    <table style={styles.table}>
      <thead>
        <tr style={styles.tableHeader}>
          <th style={styles.tableCell}>Aspect</th>
          <th style={styles.tableCell}>Class Components</th>
          <th style={styles.tableCell}>Functional + Hooks</th>
        </tr>
      </thead>
      <tbody>
        {comparisons.map((row, idx) => (
          <tr key={idx} style={idx % 2 === 0 ? styles.tableRowEven : {}}>
            <td style={styles.tableCell}><strong>{row.aspect}</strong></td>
            <td style={styles.tableCell}>{row.classComp}</td>
            <td style={styles.tableCell}>{row.funcComp}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function HooksVsClasses() {
  return (
    <div style={styles.explanation}>
      <h4>🎣 What are Hooks?</h4>
      <p>
        Hooks are special functions that let functional components "hook into" React features:
      </p>

      <div style={styles.hooksList}>
        <div style={styles.hookItem}>
          <strong>useState</strong>
          <p>Manage component state</p>
          <code style={styles.inlineCode}>const [value, setValue] = useState(initialValue)</code>
        </div>

        <div style={styles.hookItem}>
          <strong>useEffect</strong>
          <p>Handle side effects (data fetching, subscriptions, etc.)</p>
          <code style={styles.inlineCode}>useEffect(() => { /* code */ }, [dependencies])</code>
        </div>

        <div style={styles.hookItem}>
          <strong>useRef</strong>
          <p>Access DOM elements directly</p>
          <code style={styles.inlineCode}>const ref = useRef(null)</code>
        </div>

        <div style={styles.hookItem}>
          <strong>useContext</strong>
          <p>Share data without prop drilling</p>
          <code style={styles.inlineCode}>const value = useContext(MyContext)</code>
        </div>
      </div>

      <h4>🎯 Why Hooks Were Introduced</h4>

      <div style={styles.problem}>
        <p><strong>Problem with Classes:</strong></p>
        <p style={styles.code}>
          Setup in componentDidMount()<br />
          Cleanup in componentWillUnmount()<br />
          <br />
          But they're the SAME feature! Related code split apart = confusing ❌
        </p>
      </div>

      <div style={styles.solution}>
        <p><strong>Solution with Hooks:</strong></p>
        <p style={styles.code}>
          useEffect(() =&gt; {'{'}
          <br />
          &nbsp;&nbsp;// Setup<br />
          &nbsp;&nbsp;return () =&gt; {'{'}/* Cleanup */{'}'} // Together! ✅<br />
          {'}'})
        </p>
      </div>

      <p style={styles.note}>
        📌 <strong>Hooks make code easier to read, maintain, and reuse!</strong>
      </p>
    </div>
  );
}

const styles = {
  container: { padding: '20px', maxWidth: '1000px', margin: '20px auto' },
  section: { marginBottom: '30px', paddingBottom: '20px', borderBottom: '2px solid #eee' },
  codeBlock: { backgroundColor: '#f5f5f5', padding: '15px', borderRadius: '4px' },
  code: {
    fontFamily: 'monospace',
    fontSize: '13px',
    overflow: 'auto',
    backgroundColor: '#fff',
    padding: '10px',
    borderRadius: '4px',
    border: '1px solid #ddd',
  },
  liveExample: { marginTop: '15px', padding: '15px', backgroundColor: '#fff', borderRadius: '4px' },
  details: { marginTop: '10px', padding: '10px', backgroundColor: '#f0f7ff', borderRadius: '4px' },
  list: { marginLeft: '20px', lineHeight: '1.8' },
  table: {
    width: '100%',
    borderCollapse: 'collapse' as const,
    marginTop: '15px',
  },
  tableHeader: { backgroundColor: '#007bff', color: 'white' },
  tableCell: { padding: '12px', textAlign: 'left' as const, borderBottom: '1px solid #ddd' },
  tableRowEven: { backgroundColor: '#f9f9f9' },
  explanation: { padding: '15px', backgroundColor: '#f0f7ff', borderRadius: '4px' },
  hooksList: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '15px',
    marginTop: '15px',
  },
  hookItem: {
    padding: '15px',
    backgroundColor: 'white',
    border: '1px solid #ddd',
    borderRadius: '4px',
  },
  inlineCode: {
    display: 'block',
    backgroundColor: '#f5f5f5',
    padding: '8px',
    borderRadius: '4px',
    fontSize: '12px',
    overflow: 'auto',
    marginTop: '8px',
  },
  problem: {
    padding: '15px',
    backgroundColor: '#ffe6e6',
    borderLeft: '4px solid #ff0000',
    borderRadius: '4px',
    marginTop: '15px',
  },
  solution: {
    padding: '15px',
    backgroundColor: '#e6ffe6',
    borderLeft: '4px solid #00aa00',
    borderRadius: '4px',
    marginTop: '15px',
  },
  note: { marginTop: '15px', padding: '10px', backgroundColor: '#fff3cd', borderRadius: '4px' },
};
