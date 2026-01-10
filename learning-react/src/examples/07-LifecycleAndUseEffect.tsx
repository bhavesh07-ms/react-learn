import { useState, useEffect, useRef } from 'react';

/**
 * DETAILED LIFECYCLE & useEffect EXPLANATION
 * 
 * Component Lifecycle:
 * 1. Mount - Component created and inserted into DOM
 * 2. Update - Component re-renders (props/state change)
 * 3. Unmount - Component removed from DOM
 * 
 * useEffect runs side effects at different lifecycle stages
 * based on dependency array:
 * - No dependency array: runs after every render
 * - Empty array []: runs once on mount
 * - [dep1, dep2]: runs when dep1 or dep2 changes
 */

export function LifecycleAndUseEffectExample() {
  return (
    <div style={styles.container}>
      <h2>🔄 Component Lifecycle & useEffect Deep Dive</h2>

      <section style={styles.section}>
        <h3>📋 Lifecycle Phases</h3>
        <LifecycleExplanation />
      </section>

      <section style={styles.section}>
        <h3>🎣 useEffect Hook Patterns</h3>
        <EffectPatternsExample />
      </section>

      <section style={styles.section}>
        <h3>🌍 Real-World: User Activity Tracker</h3>
        <p style={styles.description}>
          Track user activity, show online status, cleanup on unmount
        </p>
        <UserActivityTracker />
      </section>

      <section style={styles.section}>
        <h3>📡 Real-World: API Data Fetching with Loading State</h3>
        <p style={styles.description}>
          Fetch data on mount, handle loading/error, cleanup ongoing requests
        </p>
        <APIDataFetchingExample />
      </section>

      <section style={styles.section}>
        <h3>⏱️ Real-World: Timer & Cleanup Example</h3>
        <p style={styles.description}>
          Timer that runs on mount and cleans up on unmount
        </p>
        <TimerWithCleanupExample />
      </section>

      <section style={styles.section}>
        <h3>🔔 Real-World: Event Listener with Cleanup</h3>
        <p style={styles.description}>
          Listen to window resize, update UI, cleanup on unmount
        </p>
        <WindowResizeTrackerExample />
      </section>

      <section style={styles.section}>
        <h3>📊 Dependency Array Deep Dive</h3>
        <DependencyArrayExplained />
      </section>
    </div>
  );
}

// ============================================================
// LIFECYCLE EXPLANATION
// ============================================================

function LifecycleExplanation() {
  return (
    <div style={styles.explanation}>
      <div style={styles.phase}>
        <h4>1️⃣ Mount Phase</h4>
        <p><strong>When:</strong> Component first renders</p>
        <p><strong>What happens:</strong></p>
        <ul style={styles.list}>
          <li>Component function runs</li>
          <li>State initialized</li>
          <li>JSX evaluated</li>
          <li>Real DOM created</li>
          <li>useEffect with [] runs</li>
        </ul>
        <pre style={styles.code}>
{`useEffect(() => {
  console.log('Component mounted!');
  // Setup: API calls, subscriptions, etc.
  return () => {
    console.log('Component will unmount');
    // Cleanup: cancel requests, unsubscribe, etc.
  };
}, []); // Empty array = run once on mount`}
        </pre>
      </div>

      <div style={styles.phase}>
        <h4>2️⃣ Update Phase</h4>
        <p><strong>When:</strong> State or props change</p>
        <p><strong>What happens:</strong></p>
        <ul style={styles.list}>
          <li>Component function runs again</li>
          <li>New state value used</li>
          <li>JSX re-evaluated</li>
          <li>Virtual DOM compared (diff)</li>
          <li>Only changed DOM updated</li>
          <li>useEffect with dependencies runs</li>
        </ul>
        <pre style={styles.code}>
{`useEffect(() => {
  console.log(\`Count changed to \${count}\`);
  // React to changes
}, [count]); // Run when count changes`}
        </pre>
      </div>

      <div style={styles.phase}>
        <h4>3️⃣ Unmount Phase</h4>
        <p><strong>When:</strong> Component removed from DOM</p>
        <p><strong>What happens:</strong></p>
        <ul style={styles.list}>
          <li>Component removed from screen</li>
          <li>All useEffect cleanup functions run</li>
          <li>Memory freed</li>
        </ul>
        <pre style={styles.code}>
{`useEffect(() => {
  // Setup
  window.addEventListener('resize', handleResize);
  
  return () => {
    // Cleanup happens here (unmount)
    window.removeEventListener('resize', handleResize);
  };
}, []);`}
        </pre>
      </div>

      <div style={styles.visualFlow}>
        <h4>Visual Flow</h4>
        <pre style={styles.code}>
{`Mount Phase:
Component Created → useEffect([]) runs → UI displays

Update Phase:
State/Props Change → Component Re-renders → 
useEffect([deps]) runs → UI updates

Unmount Phase:
removeComponent → useEffect cleanup runs → 
Component removed from DOM`}
        </pre>
      </div>
    </div>
  );
}

// ============================================================
// useEffect PATTERNS
// ============================================================

function EffectPatternsExample() {
  const [tab, setTab] = useState(0);

  const patterns = [
    {
      title: 'Pattern 1: No Dependency Array',
      code: `useEffect(() => {
  console.log('Runs after EVERY render');
});
// Runs: After initial render, after every re-render
// Use: When effect depends on all props/state`,
    },
    {
      title: 'Pattern 2: Empty Dependency Array',
      code: `useEffect(() => {
  console.log('Runs ONCE on mount');
  return () => console.log('Cleanup on unmount');
}, []);
// Runs: Only once when component mounts
// Use: Initialize data, subscriptions`,
    },
    {
      title: 'Pattern 3: Specific Dependencies',
      code: `useEffect(() => {
  console.log(\`Count is \${count}\`);
}, [count]);
// Runs: When count changes
// Cleanup: Runs before effect runs again
// Use: React to specific changes`,
    },
    {
      title: 'Pattern 4: Multiple Dependencies',
      code: `useEffect(() => {
  console.log('Count or name changed');
}, [count, name]);
// Runs: When count OR name changes
// Use: When multiple values control the effect`,
    },
  ];

  return (
    <div>
      <div style={styles.patternTabs}>
        {patterns.map((p, idx) => (
          <button
            key={idx}
            onClick={() => setTab(idx)}
            style={{
              ...styles.patternTab,
              backgroundColor: tab === idx ? '#007bff' : '#f0f0f0',
              color: tab === idx ? 'white' : 'black',
            }}
          >
            {p.title}
          </button>
        ))}
      </div>
      <pre style={styles.code}>{patterns[tab].code}</pre>
    </div>
  );
}

// ============================================================
// REAL-WORLD: USER ACTIVITY TRACKER
// ============================================================

function UserActivityTracker() {
  const [isActive, setIsActive] = useState(true);
  const [lastActivity, setLastActivity] = useState(new Date());
  const [activityLog, setActivityLog] = useState<string[]>([]);

  useEffect(() => {
    // Setup: Track user activity
    const handleUserActivity = () => {
      const time = new Date().toLocaleTimeString();
      setLastActivity(new Date());
      setActivityLog(prev => [time, ...prev.slice(0, 4)]);
      setIsActive(true);
    };

    // Track mouse/keyboard
    window.addEventListener('mousemove', handleUserActivity);
    window.addEventListener('keydown', handleUserActivity);

    // Cleanup: Remove listeners when unmount
    return () => {
      window.removeEventListener('mousemove', handleUserActivity);
      window.removeEventListener('keydown', handleUserActivity);
    };
  }, []); // Only setup/cleanup once

  // Separate effect for idle detection
  useEffect(() => {
    const interval = setInterval(() => {
      const timeSinceActive = Date.now() - lastActivity.getTime();
      const fiveSeconds = 5000;
      
      if (timeSinceActive > fiveSeconds) {
        setIsActive(false);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [lastActivity]); // Re-setup when lastActivity changes

  return (
    <div style={styles.realWorldExample}>
      <div style={styles.statusBox}>
        <div style={{
          ...styles.statusIndicator,
          backgroundColor: isActive ? '#00aa00' : '#ff0000',
        }} />
        <p>Status: <strong>{isActive ? '🟢 Active' : '🔴 Idle'}</strong></p>
      </div>

      <div style={styles.infoBox}>
        <p>Last Activity: <strong>{lastActivity.toLocaleTimeString()}</strong></p>
        <p style={styles.hint}>Move mouse or type to stay active...</p>
      </div>

      <div style={styles.logBox}>
        <h4>Activity Log (Last 5)</h4>
        {activityLog.length === 0 ? (
          <p style={styles.emptyLog}>No activity yet...</p>
        ) : (
          <ul style={styles.list}>
            {activityLog.map((log, idx) => (
              <li key={idx}>{log}</li>
            ))}
          </ul>
        )}
      </div>

      <details style={styles.details}>
        <summary>📖 How this works</summary>
        <pre style={styles.code}>
{`// Setup on mount:
// 1. Listen to mousemove and keydown
// 2. Update lastActivity on user action
// 3. Re-evaluate every 1 second if idle

// Cleanup on unmount:
// 1. Remove event listeners
// 2. Clear interval

// Multiple effects working together:
// useEffect 1: Add/remove event listeners
// useEffect 2: Check idle status periodically
`}
        </pre>
      </details>
    </div>
  );
}

// ============================================================
// REAL-WORLD: API FETCHING
// ============================================================

function APIDataFetchingExample() {
  const [data, setData] = useState<{ id: number; name: string }[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Flag to track if component is mounted
    let isMounted = true;

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        if (isMounted) {
          setData([
            { id: 1, name: 'React' },
            { id: 2, name: 'Vue' },
            { id: 3, name: 'Angular' },
          ]);
        }
      } catch (err) {
        if (isMounted) {
          setError('Failed to fetch data');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    // Cleanup: Prevent state updates if unmounted
    return () => {
      isMounted = false;
    };
  }, []); // Fetch once on mount

  return (
    <div style={styles.realWorldExample}>
      {loading && <p style={styles.loading}>⏳ Loading...</p>}
      {error && <p style={styles.error}>❌ {error}</p>}
      {data && (
        <div style={styles.dataBox}>
          <h4>Frameworks Loaded:</h4>
          <ul style={styles.list}>
            {data.map(item => (
              <li key={item.id}>{item.name}</li>
            ))}
          </ul>
        </div>
      )}

      <details style={styles.details}>
        <summary>📖 Why the isMounted flag?</summary>
        <pre style={styles.code}>
{`Problem: If component unmounts during API call,
setState will still try to update unmounted component
→ Memory leak warning!

Solution: Track if component is mounted
// In effect:
let isMounted = true;

// In cleanup:
return () => { isMounted = false; };

// Before setState:
if (isMounted) { setData(data); }

This prevents updating unmounted components!
`}
        </pre>
      </details>
    </div>
  );
}

// ============================================================
// REAL-WORLD: TIMER WITH CLEANUP
// ============================================================

function TimerWithCleanupExample() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return; // Don't setup if not running

    const interval = setInterval(() => {
      setSeconds(s => s + 1); // Use updater function
    }, 1000);

    return () => {
      clearInterval(interval); // Cleanup: stop timer
    };
  }, [isRunning]); // Re-setup when isRunning changes

  const toggleTimer = () => setIsRunning(!isRunning);
  const resetTimer = () => {
    setSeconds(0);
    setIsRunning(false);
  };

  return (
    <div style={styles.realWorldExample}>
      <div style={styles.timerDisplay}>
        <div style={styles.time}>{seconds}s</div>
        <p style={styles.timerStatus}>
          {isRunning ? '⏱️ Running' : '⏸️ Paused'}
        </p>
      </div>

      <div style={styles.buttonGroup}>
        <button onClick={toggleTimer} style={styles.button}>
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button onClick={resetTimer} style={styles.button}>
          Reset
        </button>
      </div>

      <details style={styles.details}>
        <summary>📖 How cleanup works</summary>
        <pre style={styles.code}>
{`When isRunning changes to true:
1. useEffect runs → creates interval
2. setSeconds updates every 1 second

When isRunning changes to false:
1. Cleanup function runs → clearInterval
2. Timer stops (no memory leak)

When component unmounts:
1. Cleanup function runs → clearInterval
2. No leftover timers in memory
`}
        </pre>
      </details>
    </div>
  );
}

// ============================================================
// REAL-WORLD: WINDOW RESIZE TRACKER
// ============================================================

function WindowResizeTrackerExample() {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    // Add listener on mount
    window.addEventListener('resize', handleResize);

    // Cleanup on unmount
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []); // Only add/remove listener once

  const isMobile = windowSize.width < 768;

  return (
    <div style={styles.realWorldExample}>
      <div style={{
        ...styles.sizeBox,
        backgroundColor: isMobile ? '#ff6b6b' : '#4ecdc4',
      }}>
        <h4>{isMobile ? '📱 Mobile' : '🖥️ Desktop'}</h4>
        <p style={styles.sizeText}>
          {windowSize.width} × {windowSize.height}
        </p>
      </div>

      <div style={styles.infoBox}>
        <p>Try resizing the window!</p>
        <p>This example shows real-time window size detection</p>
      </div>

      <details style={styles.details}>
        <summary>📖 Cleanup pattern</summary>
        <pre style={styles.code}>
{`useEffect(() => {
  // Setup: Add event listener
  window.addEventListener('resize', handleResize);

  // Cleanup: Remove event listener (IMPORTANT!)
  return () => {
    window.removeEventListener('resize', handleResize);
  };
}, []); // Only once on mount/unmount

Without cleanup:
❌ Multiple listeners accumulate
❌ Memory leaks
❌ Performance issues

With cleanup:
✅ Only one listener at a time
✅ No memory leaks
✅ Efficient
`}
        </pre>
      </details>
    </div>
  );
}

// ============================================================
// DEPENDENCY ARRAY EXPLAINED
// ============================================================

function DependencyArrayExplained() {
  const examples = [
    {
      title: 'No Array (runs every time)',
      deps: null,
      explanation: 'Effect runs after every render. Use when effect depends on all props/state.',
    },
    {
      title: 'Empty Array (runs once)',
      deps: [],
      explanation: 'Effect runs once on mount. Use for setup that should happen only once.',
    },
    {
      title: 'With Dependencies',
      deps: ['count', 'name'],
      explanation: 'Effect runs when count or name changes. Always list all dependencies!',
    },
  ];

  return (
    <div style={styles.explanation}>
      {examples.map((ex, idx) => (
        <div key={idx} style={styles.depExampleBox}>
          <h4>{ex.title}</h4>
          <p>{ex.explanation}</p>
          <pre style={styles.code}>
{`useEffect(() => {
  // Side effect code
}${ex.deps ? (ex.deps.length === 0 ? ', []' : `, [${ex.deps.join(', ')}]`) : ''});`}
          </pre>
        </div>
      ))}

      <div style={styles.tip}>
        <h4>⚠️ Common Mistakes</h4>
        <pre style={styles.code}>
{`❌ WRONG: Missing dependency
useEffect(() => {
  console.log(count); // count used but not in deps!
}, []);

✅ CORRECT: Include all dependencies
useEffect(() => {
  console.log(count);
}, [count]);

❌ WRONG: Creating new objects in deps
useEffect(() => {
  // ...
}, [{x: 1}]); // New object every time!

✅ CORRECT: Use primitive values or stable references
useEffect(() => {
  // ...
}, [count]);
`}
        </pre>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '20px', maxWidth: '1000px', margin: '20px auto' },
  section: { marginBottom: '30px', paddingBottom: '20px', borderBottom: '2px solid #eee' },
  description: { color: '#666', fontStyle: 'italic', marginBottom: '15px' },
  explanation: { backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '4px' },
  phase: { padding: '15px', backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '15px' },
  list: { marginLeft: '20px', lineHeight: '1.8' },
  code: { fontFamily: 'monospace', fontSize: '12px', backgroundColor: '#fff', padding: '10px', overflow: 'auto', borderRadius: '4px', lineHeight: '1.5' },
  visualFlow: { padding: '15px', backgroundColor: '#f0f7ff', borderLeft: '4px solid #007bff', borderRadius: '4px' },
  patternTabs: { display: 'flex', gap: '5px', marginBottom: '15px', flexWrap: 'wrap' as const },
  patternTab: { padding: '10px 15px', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  realWorldExample: { padding: '20px', backgroundColor: 'white', border: '2px solid #007bff', borderRadius: '8px' },
  statusBox: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' },
  statusIndicator: { width: '30px', height: '30px', borderRadius: '50%' },
  infoBox: { padding: '15px', backgroundColor: '#f0f7ff', borderRadius: '4px', marginBottom: '20px' },
  hint: { color: '#666', fontSize: '13px', marginTop: '8px' },
  logBox: { padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '4px', marginBottom: '15px' },
  emptyLog: { color: '#999', fontStyle: 'italic' },
  details: { marginTop: '15px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '4px' },
  loading: { color: '#ff6b00', fontWeight: 'bold' },
  error: { color: '#ff0000', fontWeight: 'bold' },
  dataBox: { padding: '15px', backgroundColor: '#f0f0f0', borderRadius: '4px' },
  timerDisplay: { textAlign: 'center' as const, marginBottom: '20px', padding: '20px', backgroundColor: '#f0f7ff', borderRadius: '8px' },
  time: { fontSize: '48px', fontWeight: 'bold', color: '#007bff' },
  timerStatus: { fontSize: '14px', color: '#666', marginTop: '10px' },
  buttonGroup: { display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '20px' },
  button: { padding: '10px 20px', cursor: 'pointer', borderRadius: '4px', border: 'none', backgroundColor: '#007bff', color: 'white' },
  sizeBox: { padding: '20px', borderRadius: '8px', color: 'white', textAlign: 'center' as const, marginBottom: '20px' },
  sizeText: { fontSize: '24px', fontWeight: 'bold', marginTop: '10px' },
  depExampleBox: { padding: '15px', backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '15px' },
  tip: { padding: '15px', backgroundColor: '#fff3cd', borderLeft: '4px solid #ffc107', borderRadius: '4px' },
};
