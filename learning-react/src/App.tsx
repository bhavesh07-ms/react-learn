import { useState } from 'react';
import { VirtualDOMExample } from './examples/01-VirtualDOM';
import { JSXTransformationExample } from './examples/02-JSXTransformation';
import { ComponentComparison } from './examples/03-FunctionalVsClass';
import { PropsVsStateExample } from './examples/04-PropsVsState';
import { ControlledVsUncontrolledExample } from './examples/05-ControlledVsUncontrolled';
import { InterviewQuestionsExample } from './examples/06-InterviewQuestions';
import { LifecycleAndUseEffectExample } from './examples/07-LifecycleAndUseEffect';
import './App.css';
import { UseRefDetailedExample } from './examples/09-UseRef-Detailed';
import { UseMemoDetailedExample } from './examples/10-UseMemo-Detailed';
import { UseCallbackDetailedExample } from './examples/11-UseCallback-Detailed';
import { CustomHooksExample } from './examples/12-CustomHooks';

type Topic = 'reactCore' | 'hooks';

interface SubTopic {
  id: string;
  title: string;
  component: React.ComponentType;
}

interface TopicConfig {
  id: Topic;
  name: string;
  icon: string;
  subtopics: SubTopic[];
}

const topics: TopicConfig[] = [
  {
    id: 'reactCore',
    name: '⚛️ React Core',
    icon: '🔵',
    subtopics: [
      { id: 'vdom', title: 'Virtual DOM', component: VirtualDOMExample },
      { id: 'jsx', title: 'JSX Transformation', component: JSXTransformationExample },
      { id: 'components', title: 'Functional vs Class', component: ComponentComparison },
      { id: 'propsstate', title: 'Props vs State', component: PropsVsStateExample },
      { id: 'forms', title: 'Controlled vs Uncontrolled', component: ControlledVsUncontrolledExample },
      { id: 'interview', title: 'Interview Questions', component: InterviewQuestionsExample },
      { id: 'lifecycle', title: 'Lifecycle & useEffect', component: LifecycleAndUseEffectExample },
    ],
  },
  {
    id: 'hooks',
    name: '🪝 Hooks',
    icon: '🟣',
    subtopics: [
      { id: 'useref', title: 'useRef - DOM Access & Mutable Values', component: UseRefDetailedExample },
      { id: 'usememo', title: 'useMemo - Performance Optimization', component: UseMemoDetailedExample },
      { id: 'usecallback', title: 'useCallback - Function Stability', component: UseCallbackDetailedExample },
      { id: 'customhooks', title: 'Custom Hooks - Reusable Logic', component: CustomHooksExample },
    ],
  },
];

function App() {
  const [isHome, setIsHome] = useState<boolean>(true);
  const [activeTopic, setActiveTopic] = useState<Topic>('reactCore');
  const [activeSubtopic, setActiveSubtopic] = useState<string>('vdom');

  const currentTopic = topics.find(t => t.id === activeTopic);
  const currentSubtopic = currentTopic?.subtopics.find(s => s.id === activeSubtopic);
  const ActiveComponent = currentSubtopic?.component || ConceptsGuide;

  const showHome = isHome;

  return (
    <div className="app">
      <header className="header">
        <h1>🚀 React Learning Guide</h1>
        <p>Understanding How React Works (Not Just Syntax)</p>
      </header>

      <nav className="navigation">
        <div className="topic-buttons">
          <button 
            className={`topic-button ${isHome ? 'active' : ''}`}
            onClick={() => {
              setIsHome(true);
            }}
          >
            📌 Home
          </button>
          {topics.map(topic => (
            <button
              key={topic.id}
              className={`topic-button ${!isHome && activeTopic === topic.id ? 'active' : ''}`}
              onClick={() => {
                setIsHome(false);
                setActiveTopic(topic.id);
                setActiveSubtopic(topic.subtopics[0].id);
              }}
            >
              {topic.name}
            </button>
          ))}
        </div>

        {!isHome && currentTopic && (
          <div className="subtopic-buttons">
            {currentTopic.subtopics.map(subtopic => (
              <button
                key={subtopic.id}
                className={`subtopic-button ${activeSubtopic === subtopic.id ? 'active' : ''}`}
                onClick={() => setActiveSubtopic(subtopic.id)}
              >
                {subtopic.title}
              </button>
            ))}
          </div>
        )}
      </nav>

      <main className="main-content">
        {showHome ? <ConceptsGuide /> : <ActiveComponent />}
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
