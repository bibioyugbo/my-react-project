import {memo} from 'react';


type ExpensiveChildProps={
    onClick:()=>void,
    name: string
}
// Child component wrapped in memo for optimization
export const ExpensiveChild = memo(function ExpensiveChild({onClick, name}:ExpensiveChildProps) {
    console.log(`${name} rendered!`);
    return (
        <button onClick={onClick}>
            {name}
        </button>
    );
});

