/**
 * JSX → JAVASCRIPT TRANSFORMATION
 * 
 * JSX is syntactic sugar. It's NOT HTML, it's function calls!
 * 
 * JSX:                          Compiles to:
 * <h1>Hello</h1>        →       React.createElement('h1', null, 'Hello')
 * 
 * Every JSX element becomes a JavaScript object:
 * {
 *   type: 'h1',
 *   props: { children: 'Hello' },
 *   ...
 * }
 */

import React from 'react';

export function JSXTransformationExample() {
  // These two are IDENTICAL!

  // ✅ JSX way (cleaner, what we write)
  const jsxElement = (
    <div className="card">
      <h1>Hello React!</h1>
      <p>This is JSX</p>
    </div>
  );

  // ✅ JavaScript way (what it compiles to)
  const jsElement = React.createElement(
    'div',
    { className: 'card' },
    React.createElement('h1', null, 'Hello React!'),
    React.createElement('p', null, 'This is JSX')
  );

  // Both create the same JavaScript object!
  // jsxElement and jsElement are identical

  return (
    <div style={styles.container}>
      <h2>JSX → JavaScript</h2>

      <section style={styles.section}>
        <h3>1️⃣ Simple Example</h3>
        <CodeComparison
          jsx={`<div className="card">
  <h1>Hello!</h1>
</div>`}
          js={`React.createElement(
  'div',
  { className: 'card' },
  React.createElement('h1', null, 'Hello!')
)`}
          result={`{
  type: 'div',
  props: {
    className: 'card',
    children: {
      type: 'h1',
      props: { children: 'Hello!' }
    }
  }
}`}
        />
      </section>

      <section style={styles.section}>
        <h3>2️⃣ With Expressions</h3>
        <ExpressionExample />
      </section>

      <section style={styles.section}>
        <h3>3️⃣ With Props & Children</h3>
        <PropsExample />
      </section>

      <section style={styles.section}>
        <h3>4️⃣ Conditional Rendering</h3>
        <ConditionalExample />
      </section>

      <details style={styles.details}>
        <summary>🔍 Key Insights</summary>
        <pre style={styles.code}>
{`✅ JSX is NOT HTML
   It's a function call: React.createElement(...)

✅ JSX returns JavaScript OBJECTS
   Not strings, not HTML - plain JavaScript objects

✅ These objects describe what should be rendered
   They're not the actual DOM elements yet!

✅ React uses these objects to:
   1. Create Virtual DOM
   2. Diff with previous Virtual DOM
   3. Update the Real DOM

✅ You can use regular JavaScript expressions in JSX
   {variable}, {expression}, {function()}

✅ Attributes become props
   className → className prop
   onClick → onClick prop
`}
        </pre>
      </details>
    </div>
  );
}

function CodeComparison({ jsx, js, result }: { jsx: string; js: string; result: string }) {
  return (
    <div style={styles.comparison}>
      <div style={styles.column}>
        <h4>📝 JSX (What you write)</h4>
        <pre style={styles.code}>{jsx}</pre>
      </div>
      <div style={styles.column}>
        <h4>⚙️ Compiles to</h4>
        <pre style={styles.code}>{js}</pre>
      </div>
      <div style={styles.column}>
        <h4>📦 JavaScript Object</h4>
        <pre style={styles.code}>{result}</pre>
      </div>
    </div>
  );
}

function ExpressionExample() {
  const name = 'React';
  const count = 42;
  const isActive = true;

  return (
    <div style={styles.example}>
      <p>JSX with expressions:</p>
      <CodeComparison
        jsx={`const name = 'React';
const count = 42;

<div>
  <h1>Hello {name}!</h1>
  <p>Count: {count}</p>
  <p>Active: {isActive ? 'Yes' : 'No'}</p>
</div>`}
        js={`React.createElement('div', null,
  React.createElement('h1', null, \`Hello \${name}!\`),
  React.createElement('p', null, \`Count: \${count}\`),
  React.createElement('p', null, 
    \`Active: \${isActive ? 'Yes' : 'No'}\`
  )
)`}
        result={`{
  type: 'div',
  props: {
    children: [
      { type: 'h1', props: { children: 'Hello React!' } },
      { type: 'p', props: { children: 'Count: 42' } },
      { type: 'p', props: { children: 'Active: Yes' } }
    ]
  }
}`}
      />
      <p style={styles.note}>
        ✅ {name} {count} = Expressions evaluated to their values
      </p>
    </div>
  );
}

function PropsExample() {
  return (
    <div style={styles.example}>
      <CodeComparison
        jsx={`<Button 
  disabled={true}
  onClick={() => console.log('clicked')}
>
  Click me
</Button>`}
        js={`React.createElement(Button, {
  disabled: true,
  onClick: () => console.log('clicked'),
  children: 'Click me'
})`}
        result={`{
  type: Button (component function),
  props: {
    disabled: true,
    onClick: [Function],
    children: 'Click me'
  }
}`}
      />
      <p style={styles.note}>
        ✅ JSX attributes become props object keys
      </p>
    </div>
  );
}

function ConditionalExample() {
  const isLoggedIn = true;

  return (
    <div style={styles.example}>
      <CodeComparison
        jsx={`const isLoggedIn = true;

<div>
  {isLoggedIn ? (
    <p>Welcome back!</p>
  ) : (
    <p>Please log in</p>
  )}
</div>`}
        js={`React.createElement('div', null,
  isLoggedIn
    ? React.createElement('p', null, 'Welcome back!')
    : React.createElement('p', null, 'Please log in')
)`}
        result={`{
  type: 'div',
  props: {
    children: {
      type: 'p',
      props: { 
        children: isLoggedIn 
          ? 'Welcome back!' 
          : 'Please log in'
      }
    }
  }
}`}
      />
      <p style={styles.note}>
        ✅ Conditional logic evaluates to an element
      </p>
    </div>
  );
}

const styles = {
  container: { padding: '20px', maxWidth: '1000px', margin: '20px auto' },
  section: { marginBottom: '30px', paddingBottom: '20px', borderBottom: '2px solid #eee' },
  comparison: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '15px',
    marginBottom: '15px',
  },
  column: { backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '4px' },
  example: { marginBottom: '20px' },
  code: {
    backgroundColor: '#fff',
    border: '1px solid #ddd',
    padding: '10px',
    borderRadius: '4px',
    overflow: 'auto',
    fontSize: '12px',
    fontFamily: 'monospace',
  },
  details: { marginTop: '20px', padding: '15px', backgroundColor: '#f0f7ff', borderRadius: '4px' },
  note: { color: '#666', fontStyle: 'italic', marginTop: '10px' },
};
