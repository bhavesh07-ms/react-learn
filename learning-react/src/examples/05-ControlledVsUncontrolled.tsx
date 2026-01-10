import { useState, useRef } from 'react';

/**
 * CONTROLLED vs UNCONTROLLED COMPONENTS
 * 
 * CONTROLLED:
 * - React state controls the input value
 * - Value always matches state
 * - Can validate, transform, etc on every keystroke
 * - More powerful but more code
 * 
 * UNCONTROLLED:
 * - DOM controls the input value
 * - Use refs to access DOM
 * - Simpler for simple cases
 * - Like regular HTML forms
 */

export function ControlledVsUncontrolledExample() {
  return (
    <div style={styles.container}>
      <h2>Controlled vs Uncontrolled Components</h2>

      <section style={styles.section}>
        <h3>🎮 Controlled Component</h3>
        <p style={styles.description}>React controls the input value through state</p>
        <ControlledForm />
      </section>

      <section style={styles.section}>
        <h3>🎯 Uncontrolled Component</h3>
        <p style={styles.description}>DOM controls the input, React just gets the value</p>
        <UncontrolledForm />
      </section>

      <section style={styles.section}>
        <h3>📊 Real-World Example: Email Validation</h3>
        <EmailValidationExample />
      </section>

      <section style={styles.section}>
        <h3>📋 Comparison Table</h3>
        <ComparisonTable />
      </section>

      <section style={styles.section}>
        <h3>🤔 When to Use Which?</h3>
        <WhenToUse />
      </section>
    </div>
  );
}

// ============================================================
// CONTROLLED COMPONENT
// ============================================================

function ControlledForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submitted:', { email, password });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
  };

  return (
    <div style={styles.form}>
      <h4>Controlled Form Example</h4>
      <p style={styles.note}>Try typing - React state updates in real-time</p>

      <form onSubmit={handleSubmit}>
        <div style={styles.formGroup}>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email..."
            style={styles.input}
          />
          <p style={styles.inputInfo}>
            Current value in state: <strong>{email || '(empty)'}</strong>
          </p>
        </div>

        <div style={styles.formGroup}>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password..."
            style={styles.input}
          />
          <p style={styles.inputInfo}>
            Characters: {password.length}
          </p>
        </div>

        <button
          type="submit"
          disabled={!email || !password}
          style={{
            ...styles.button,
            opacity: !email || !password ? 0.5 : 1,
            cursor: !email || !password ? 'not-allowed' : 'pointer',
          }}
        >
          Submit
        </button>
      </form>

      {submitted && (
        <div style={styles.success}>
          ✅ Form submitted! Email: {email}
        </div>
      )}

      <details style={styles.details}>
        <summary>💡 How Controlled Components Work</summary>
        <pre style={styles.code}>
{`function ControlledForm() {
  const [email, setEmail] = useState('');

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}  // ← React controls this
        onChange={(e) => setEmail(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  );
}

// Flow:
// 1. User types 'j'
// 2. onChange fires
// 3. setEmail('j') called
// 4. Component re-renders
// 5. Input shows 'j'
// 6. Repeat for each character

// Benefits:
// ✅ Can validate on every keystroke
// ✅ Can disable button when form invalid
// ✅ Can transform input in real-time
// ✅ React always knows the value
`}
        </pre>
      </details>
    </div>
  );
}

// ============================================================
// UNCONTROLLED COMPONENT
// ============================================================

function UncontrolledForm() {
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState({ email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Get values from DOM using refs
    const email = emailRef.current?.value || '';
    const password = passwordRef.current?.value || '';
    
    console.log('Submitted:', { email, password });
    setSubmittedData({ email, password });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
  };

  return (
    <div style={styles.form}>
      <h4>Uncontrolled Form Example</h4>
      <p style={styles.note}>React doesn't track changes, just gets value on submit</p>

      <form onSubmit={handleSubmit}>
        <div style={styles.formGroup}>
          <label>Email:</label>
          <input
            type="email"
            ref={emailRef}
            placeholder="Enter email..."
            style={styles.input}
          />
          <p style={styles.inputInfo}>
            React doesn't know what's here until submit
          </p>
        </div>

        <div style={styles.formGroup}>
          <label>Password:</label>
          <input
            type="password"
            ref={passwordRef}
            placeholder="Enter password..."
            style={styles.input}
          />
          <p style={styles.inputInfo}>
            Use ref to access DOM value
          </p>
        </div>

        <button type="submit" style={styles.button}>
          Submit
        </button>
      </form>

      {submitted && (
        <div style={styles.success}>
          ✅ Form submitted! Email: {submittedData.email}
        </div>
      )}

      <details style={styles.details}>
        <summary>💡 How Uncontrolled Components Work</summary>
        <pre style={styles.code}>
{`function UncontrolledForm() {
  const emailRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Get value from DOM only when needed
    const email = emailRef.current.value;
    console.log(email);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        ref={emailRef}  // ← Just get reference
      />
      <button type="submit">Submit</button>
    </form>
  );
}

// Flow:
// 1. User types 'john@example.com'
// 2. React doesn't know! (no onChange)
// 3. Input value stored in DOM
// 4. User clicks submit
// 5. We use ref to get value from DOM
// 6. React processes the value

// Disadvantages:
// ❌ Can't validate in real-time
// ❌ Can't disable button conditionally
// ❌ Have to use refs (not elegant)
// ❌ React not in control
`}
        </pre>
      </details>
    </div>
  );
}

// ============================================================
// REAL-WORLD EXAMPLE: EMAIL VALIDATION
// ============================================================

function EmailValidationExample() {
  const [email, setEmail] = useState('');

  const isValidEmail = (value: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  };

  const getEmailStatus = () => {
    if (!email) return { status: 'empty', color: '#999', text: 'Enter email...' };
    if (isValidEmail(email)) return { status: 'valid', color: '#00aa00', text: '✅ Valid' };
    return { status: 'invalid', color: '#ff0000', text: '❌ Invalid' };
  };

  const status = getEmailStatus();

  return (
    <div style={styles.example}>
      <h4>Real-Time Email Validation (Controlled)</h4>
      <p style={styles.note}>Only possible with controlled component!</p>

      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter email..."
        style={{
          ...styles.input,
          borderColor: status.color,
        }}
      />

      <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
        <p>Status: <span style={{ color: status.color, fontWeight: 'bold' }}>{status.text}</span></p>
        <p>Current value: <code>{email}</code></p>
      </div>

      <details style={styles.details}>
        <summary>Why this requires controlled component:</summary>
        <pre style={styles.code}>
{`// With controlled component (current example):
// 1. User types 'john'
// 2. onChange fires → setEmail('john')
// 3. Component re-renders with new email
// 4. Validation runs: 'john' is invalid
// 5. Display ❌ Invalid in real-time

// With uncontrolled component (won't work):
// 1. User types 'john'
// 2. onChange doesn't exist
// 3. We have no idea they typed until submit
// 4. Can't show validation in real-time ❌
`}
        </pre>
      </details>
    </div>
  );
}

// ============================================================
// COMPARISON TABLE
// ============================================================

function ComparisonTable() {
  const data = [
    { aspect: 'Value source', controlled: 'React state', uncontrolled: 'DOM' },
    { aspect: 'Access value', controlled: 'this.state / hooks', uncontrolled: 'ref.current.value' },
    { aspect: 'Re-render', controlled: 'Every keystroke', uncontrolled: 'Only on submit' },
    { aspect: 'Real-time validation', controlled: '✅ Yes', uncontrolled: '❌ No' },
    { aspect: 'Default value', controlled: 'state = value', uncontrolled: 'defaultValue attr' },
    { aspect: 'Complexity', controlled: 'More code', uncontrolled: 'Less code' },
    { aspect: 'Control', controlled: '✅ React in control', uncontrolled: '❌ DOM in control' },
    { aspect: 'Use case', controlled: 'Dynamic forms', uncontrolled: 'Simple forms' },
  ];

  return (
    <table style={styles.table}>
      <thead>
        <tr style={styles.tableHeader}>
          <th style={styles.tableCell}>Aspect</th>
          <th style={styles.tableCell}>Controlled 🎮</th>
          <th style={styles.tableCell}>Uncontrolled 🎯</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={idx} style={idx % 2 === 0 ? styles.tableRowEven : {}}>
            <td style={styles.tableCell}><strong>{row.aspect}</strong></td>
            <td style={styles.tableCell}>{row.controlled}</td>
            <td style={styles.tableCell}>{row.uncontrolled}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// ============================================================
// WHEN TO USE
// ============================================================

function WhenToUse() {
  return (
    <div style={styles.explanation}>
      <h4>✅ Use CONTROLLED Components When:</h4>
      <ul style={styles.list}>
        <li>You need real-time validation</li>
        <li>You need to disable submit button conditionally</li>
        <li>You need to transform input as user types</li>
        <li>You need to save form state (unsaved changes warning)</li>
        <li>You need dynamic form fields</li>
        <li>You need to integrate with React state management</li>
      </ul>

      <h4 style={{ marginTop: '20px' }}>❌ Use UNCONTROLLED Components When:</h4>
      <ul style={styles.list}>
        <li>Simple form, just submit on click</li>
        <li>You're integrating with non-React code</li>
        <li>File uploads (can't be controlled)</li>
        <li>You don't need real-time feedback</li>
      </ul>

      <div style={styles.recommendation}>
        <h4>📌 Modern React Recommendation</h4>
        <p>
          <strong>Use CONTROLLED components by default.</strong> They give you more power and are 
          the modern React pattern. Only use uncontrolled when you have a specific reason.
        </p>
      </div>

      <div style={styles.example}>
        <h4>🎯 Quick Decision Tree</h4>
        <pre style={styles.code}>
{`Do you need real-time validation?
  YES → Use Controlled ✅
  NO  → Use Uncontrolled (simpler)

Do you need conditional submit button?
  YES → Use Controlled ✅
  NO  → Use Uncontrolled (simpler)

Do you need to transform input?
  YES → Use Controlled ✅
  NO  → Use Uncontrolled (simpler)

Are you building a complex form?
  YES → Use Controlled ✅
  NO  → Use Uncontrolled (simpler)
`}
        </pre>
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
  description: { color: '#666', fontStyle: 'italic' },
  form: { padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '4px' },
  formGroup: { marginBottom: '15px' },
  input: { 
    padding: '8px', 
    fontSize: '14px', 
    borderRadius: '4px', 
    border: '2px solid #ddd',
    width: '100%',
    marginTop: '5px',
    fontFamily: 'inherit',
  },
  inputInfo: { fontSize: '12px', color: '#666', marginTop: '5px' },
  button: { 
    padding: '8px 16px', 
    cursor: 'pointer', 
    borderRadius: '4px', 
    border: 'none',
    backgroundColor: '#007bff', 
    color: 'white',
    fontSize: '14px',
  },
  success: { marginTop: '15px', padding: '10px', backgroundColor: '#d4edda', color: '#155724', borderRadius: '4px' },
  details: { marginTop: '10px', padding: '10px', backgroundColor: '#f0f7ff', borderRadius: '4px' },
  code: { fontFamily: 'monospace', fontSize: '12px', backgroundColor: '#fff', padding: '10px', overflow: 'auto', borderRadius: '4px' },
  note: { fontSize: '13px', color: '#666', fontStyle: 'italic' },
  example: { padding: '15px', backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '4px', marginTop: '10px' },
  explanation: { padding: '15px', backgroundColor: '#f0f7ff', borderRadius: '4px' },
  table: { width: '100%', borderCollapse: 'collapse' as const },
  tableHeader: { backgroundColor: '#007bff', color: 'white' },
  tableCell: { padding: '12px', textAlign: 'left' as const, borderBottom: '1px solid #ddd' },
  tableRowEven: { backgroundColor: '#f9f9f9' },
  list: { marginLeft: '20px', lineHeight: '1.8' },
  recommendation: { padding: '15px', backgroundColor: '#e6ffe6', borderLeft: '4px solid #00aa00', borderRadius: '4px', marginTop: '15px' },
};
