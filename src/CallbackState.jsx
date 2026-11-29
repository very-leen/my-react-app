import { useState } from 'react'

function CallbackState() {
    const [count, setCount] = useState(0);

    //adding one to state variable directly 3 times registers as one update hence count remains 1
    //but callbacks refer to previous pending state in queue and updates it
    function increment() {
        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);
    }

    function decrement() {
        setCount(prevCount => prevCount - 1)
        setCount(prevCount => prevCount - 1)
    }

    function reset() {
        setCount(0)
    }
    return (
        <>
            <p>Count: {count}</p>
            <button onClick={decrement}>Decrement</button>
            <button onClick={reset}>Reset</button>
            <button onClick={increment}>Increment</button>
        </>
    )
}

export default CallbackState;