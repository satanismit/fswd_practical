import { useState } from 'react';

function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState('');

  const handleAddition = (e) => {
    e.preventDefault();
    const sum = Number(num1) + Number(num2);
    setResult(sum);
  };

  return (
    <div>
      <h2>Addition Calculator</h2>
      <form onSubmit={handleAddition}>
        <div>
          <label>First Number:</label>
          <input
            type="number"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Second Number:</label>
          <input
            type="number"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
            required
          />
          
        </div>
        <br />
        <button type="submit">Add Numbers</button>
      </form>
      {result !== '' && <div>Result: {result}</div>}
    </div>
  );
}

export default App;