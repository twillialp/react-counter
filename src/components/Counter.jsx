import { useEffect, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]);
  useEffect( () => {setHistory(prevHistory => [...prevHistory, count])}, [count] ) 

  const increase = () => { setCount(count => count + 1) };
  const decrease = () => { setCount(count => count - 1) };
  const reset = () => {setCount(0)};

  

  return (
    <>
     <h2>Count: {count}</h2>
     <button>
        <span onClick={increase}>+</span>
      </button>
      <button>
        <span onClick={decrease}>-</span>
      </button>
      <button>
        <span onClick={reset}>Reset</span>
      </button>
      
        <div><p>Previous Values:
      <ul>
        {history.map((count, index) => (
          <li key={index}>{count}</li>
        ))}
      </ul>
  </p>
    </div>
    </>
  );
}
export default Counter;
