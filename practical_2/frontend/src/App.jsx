import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Counter App</h1>
      <div style={{ fontSize: '24px', margin: '20px 0' }}>{count}</div>
      <div>
        <button 
          onClick={decrement}
          style={{ margin: '0 10px', padding: '8px 16px', fontSize: '16px' }}
        >
          -
        </button>
        <button 
          onClick={increment}
          style={{ margin: '0 10px', padding: '8px 16px', fontSize: '16px' }}
        >
          +
        </button>
        <button 
          onClick={reset}
          style={{ margin: '0 10px', padding: '8px 16px', fontSize: '16px' }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;