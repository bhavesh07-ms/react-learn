import { useState } from 'react';
import { VirtualDOMExample } from './examples/01-VirtualDOM';
import { JSXTransformationExample } from './examples/02-JSXTransformation';
import { ComponentComparison } from './examples/03-FunctionalVsClass';
import { PropsVsStateExample } from './examples/04-PropsVsState';
import { ControlledVsUncontrolledExample } from './examples/05-ControlledVsUncontrolled';
import { InterviewQuestionsExample } from './examples/06-InterviewQuestions';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState(0);

  const pages = [
    { title: '📌 React Concepts Guide', component: ConceptsGuide },
    { title: '1️⃣ Virtual DOM', component: VirtualDOMExample },
    { title: '2️⃣ JSX → JavaScript', component: JSXTransformationExample },
    { title: '3️⃣ Functional vs Class', component: ComponentComparison },
    { title: '4️⃣ Props vs State', component: PropsVsStateExample },
    { title: '5️⃣ Controlled vs Uncontrolled', component: ControlledVsUncontrolledExample },
    { title: '6️⃣ Interview Questions', component: InterviewQuestionsExample },
  ];

  const ActiveComponent = pages[activePage].component;

  return (
    <div className="app">
      <header className="header">
        <h1>🚀 React Learning Guide</h1>
        <p>Understanding How React Works (Not Just Syntax)</p>
      </header>

      <nav className="navigation">
        <div className="nav-buttons">
          {pages.map((page, idx) => (
            <button
              key={idx}
              onClick={() => setActivePage(idx)}
              className={`nav-button ${activePage === idx ? 'active' : ''}`}
            >
              {page.title}
            </button>
          ))}
        </div>
      </nav>

      <main className="main-content">
        <ActiveComponent />
      </main>

      <footer className="footer">
        <p>💡 Focus on understanding concepts, not just memorizing syntax</p>
      </footer>
    </div>
  );
}

function ConceptsGuide() {
  return (
    <div className="concepts-guide">
      <h2>📚 React Concepts Guide</h2>
      
      <section className="intro-section">
        <h3>Welcome to React Learning!</h3>
        <p>
          This guide focuses on <strong>understanding HOW React works</strong>, not just learning syntax. 
          The interviewer will check if you truly understand React's mental model.
        </p>
      </section>

      <section className="guide-section">
        <h3>📖 What You'll Learn</h3>
        
        <div className="concept-card">
          <h4>1️⃣ Virtual DOM</h4>
          <p>Why React uses a Virtual DOM and how it makes React fast</p>
          <ul>
            <li>✅ Virtual DOM is a JavaScript representation of the UI</li>
            <li>✅ React diffs old and new Virtual DOM in memory (FAST)</li>
            <li>✅ Only changed elements update in Real DOM (MINIMAL updates)</li>
          </ul>
        </div>

        <div className="concept-card">
          <h4>2️⃣ JSX → JavaScript</h4>
          <p>JSX is syntactic sugar that compiles to JavaScript function calls</p>
          <ul>
            <li>✅ JSX is NOT HTML, it's function calls</li>
            <li>✅ &lt;h1&gt;Hello&lt;/h1&gt; becomes React.createElement(...)</li>
            <li>✅ The result is a JavaScript object describing what to render</li>
          </ul>
        </div>

        <div className="concept-card">
          <h4>3️⃣ Functional vs Class Components</h4>
          <p>Why React moved from classes to functional components with hooks</p>
          <ul>
            <li>✅ Class components are verbose and use "this" keyword</li>
            <li>✅ Functional components are simpler and cleaner</li>
            <li>✅ Hooks (useState, useEffect) organize code by feature</li>
          </ul>
        </div>

        <div className="concept-card">
          <h4>4️⃣ Props vs State</h4>
          <p>Understanding the difference and when to use each</p>
          <ul>
            <li>✅ Props: Data from parent (read-only)</li>
            <li>✅ State: Component's own data (can change)</li>
            <li>✅ Data flows one-way: Parent → Child</li>
          </ul>
        </div>

        <div className="concept-card">
          <h4>5️⃣ Controlled vs Uncontrolled</h4>
          <p>Two ways to handle form inputs in React</p>
          <ul>
            <li>✅ Controlled: React state controls input value</li>
            <li>✅ Uncontrolled: DOM controls input value</li>
            <li>✅ Use controlled for modern React applications</li>
          </ul>
        </div>

        <div className="concept-card">
          <h4>6️⃣ Key Interview Questions</h4>
          <p>Questions that check if you understand React's design</p>
          <ul>
            <li>✅ Why is React fast?</li>
            <li>✅ What happens when state changes?</li>
            <li>✅ Why can't we modify props?</li>
            <li>✅ What is reconciliation?</li>
          </ul>
        </div>
      </section>

      <section className="guide-section">
        <h3>🎯 How to Use This Guide</h3>
        <div className="guide-steps">
          <div className="step">
            <h4>Step 1: Read the Theory</h4>
            <p>Start with each concept's explanation. Understand the "why"</p>
          </div>
          <div className="step">
            <h4>Step 2: See the Examples</h4>
            <p>Click through live examples and interactive demos</p>
          </div>
          <div className="step">
            <h4>Step 3: Experiment</h4>
            <p>Modify examples and see what happens</p>
          </div>
          <div className="step">
            <h4>Step 4: Internalize</h4>
            <p>Explain each concept in your own words</p>
          </div>
        </div>
      </section>

      <section className="guide-section">
        <h3>💡 Key Principles</h3>
        <div className="principles">
          <div className="principle">
            <strong>React is Declarative</strong>
            <p>You describe WHAT the UI should look like, not HOW to make it</p>
          </div>
          <div className="principle">
            <strong>Component-Based</strong>
            <p>Break UI into small, reusable pieces</p>
          </div>
          <div className="principle">
            <strong>Unidirectional Data Flow</strong>
            <p>Data flows from parent to child via props</p>
          </div>
          <div className="principle">
            <strong>State Drives the UI</strong>
            <p>UI is a function of state: UI = f(state)</p>
          </div>
        </div>
      </section>

      <section className="guide-section">
        <h3>🚀 Getting Started</h3>
        <p>Click on any topic above to dive into the examples!</p>
        <p style={{ color: '#666', marginTop: '15px' }}>
          Each page has theory, code examples, and live interactive demos.
        </p>
      </section>
    </div>
  );
}

export default App;
