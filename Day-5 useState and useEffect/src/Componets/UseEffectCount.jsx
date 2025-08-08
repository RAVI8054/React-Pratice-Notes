import { useEffect, useState } from 'react';

function UseEffectCount() {
    const [count, setCount] = useState(5);

    useEffect(() => {
        // setTimeout(() => {
        //     setCount(count => count + 5);
        // }, 5000);
        
        setTimeout((count) =>
            setCount(count + 5)
            , 5000);
    }, []);

    return (
        <div>
            <h1>count: {count}</h1>
        </div>
    );
}

export default UseEffectCount;
