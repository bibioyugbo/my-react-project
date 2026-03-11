// # React Hooks – Practical Guide
//
// This guide explains **React Hooks** with clear explanations and examples you can copy into your IDE (like WebStorm) and run.
//
//     Each section includes:
//     - Explanation
//     - Example you can run
// - Two practice exercises
//
// ---
//
// # What Are React Hooks?
//
//     React Hooks are **special functions that allow functional components to use React features** like state, lifecycle behavior, and context.
//
//     Before Hooks existed, these features were only available in **class components**.
//
// Hooks let you:
//
// - Store component data
// - Run logic after rendering
// - Access DOM elements
// - Optimize performance
// - Share logic across components



// import { useRef,useState } from "react";
//
// export default function App() {
//
//     const renderCount = useRef(0);
//
//     const [count, setCount] = useState(0);
//
//     renderCount.current++;
//
//     return (
//         <div>
//
//             <p>Renders: {renderCount.current}</p>
//
//             <button onClick={() => setCount(count + 1)}>
//                 Increase
//             </button>
//
//         </div>
//     );
// }

// import {useState, useMemo} from 'react';
//
// export default function ExpensiveCalculation() {
//     const [count, setCount] = useState(0);
//     const [input, setInput] = useState('');
//
//     // This runs on every render - BAD!
//     const expensiveValue = calculatePrimes(count);
//
//     // This only runs when count changes - GOOD!
//     const memoizedValue = useMemo(() => {
//         console.log('Calculating primes...');
//         return calculatePrimes(count);
//     }, [count]);
//
//     return (
//         <div>
//             <input
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//                 placeholder="Type to trigger re-renders"
//             />
//             <button onClick={() => setCount(count + 1)}>
//                 Count: {count}
//             </button>
//             <p>Prime numbers up to {count}: {memoizedValue}</p>
//         </div>
//     );
// }
//
// // Expensive function that finds prime numbers
// function calculatePrimes(max:number) {
//     console.log('Expensive calculation running...');
//     const primes = [];
//     for (let i = 2; i <= max; i++) {
//         let isPrime = true;
//         for (let j = 2; j < i; j++) {
//             if (i % j === 0) {
//                 isPrime = false;
//                 break;
//             }
//         }
//         if (isPrime) primes.push(i);
//     }
//     return primes.join(', ');
// }

//
// import {useCallback, useState} from "react";
// import {ExpensiveChild} from "./ExpensiveChild.tsx";
//
// export default function ParentUseCallBack() {
//     const [count, setCount] = useState(0);
//     const [name, setName] = useState('');
//
//     // Without useCallback - creates new function on every render
//     const handleClick1 = () => {
//         console.log('Button 1 clicked');
//     };
//
//     // With useCallback - same function reference until dependencies change
//     const handleClick2 = useCallback(() => {
//         console.log('Button 2 clicked');
//     }, []); // No dependencies, so function never changes
//
//     const handleClick3 = useCallback(() => {
//         console.log(`Count is: ${count}`);
//     }, [count]); // Only changes when count changes
//
//     return (
//         <div>
//             <input
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 placeholder="Type to trigger re-renders"
//             />
//             <button onClick={() => setCount(count + 1)}>
//                 Count: {count}
//             </button>
//
//             {/* These will re-render unnecessarily */}
//             <ExpensiveChild onClick={handleClick1} name="Without useCallback"/>
//
//             {/* These won't re-render unless dependencies change */}
//             <ExpensiveChild onClick={handleClick2} name="With useCallback (no deps)"/>
//             <ExpensiveChild onClick={handleClick3} name="With useCallback (count dep)"/>
//         </div>
//     );
// }

// Custom hook for counter logic
import {useCallback, useState} from "react";

function useCounter(initialValue: number = 0) {
    const [count, setCount] = useState<number>(initialValue);

    const increment = useCallback(() => setCount(c => c + 1), []);
    const decrement = useCallback(() => setCount(c => c - 1), []);
    const reset = useCallback(() => setCount(initialValue), [initialValue]);
    const setValue = useCallback((value: number) => setCount(value), []);

    return {
        count,
        increment,
        decrement,
        reset,
        setValue
    } as const;
}

// Using the custom hook - much cleaner!
//  function Counter() {
//     const {count, increment, decrement, reset} = useCounter(10);
//
//     return (
//         <div>
//             <h2>Count: {count}</h2>
//             <button onClick={increment}>+</button>
//             <button onClick={decrement}>-</button>
//             <button onClick={reset}>Reset</button>
//         </div>
//     );
// }

// Another component using the same logic
export default function ScoreTracker() {
    const playerA = useCounter(0);
    const playerB = useCounter(0);

    return (
        <div>
            <div>
                Player A: {playerA.count}
                <button onClick={playerA.increment}>+1</button>
            </div>
            <div>
                Player B: {playerB.count}
                <button onClick={playerB.increment}>+1</button>
            </div>
            <button onClick={() => {
                playerA.reset();
                playerB.reset();
            }}>
                Reset Game
            </button>
        </div>
    );
}