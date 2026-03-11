import {useEffect, useState} from "react";


export default function MyComponent() {

    const [count, setCount] = useState(0)

    const increaseCount = (step:number)=>{
        setCount(prevState =>prevState + step)
    }



    const handleClick = (e:React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()
        console.log(e);
        console.log("event target",e.target);
        console.log("event current target",e.currentTarget);
    };


    // const handleDelete = (id: number) => {
    //     console.log("Deleting item", id);
    // };

    function greetStudent(name:string) {
        console.log("Hello" + name);
    }


    useEffect(() => {
        greetStudent("Fikayo")
    }, []);

    return(
        <>

            {/*function reference*/}
            {/*<button type={"submit"} onClick={handleClick}>Click me</button>*/}

            <p>Count: {count}</p>
            <div style={{display:"flex", gap:"15px"}}>
                <button onClick={()=>increaseCount(2)}>Add 2</button>
                <button onClick={()=>increaseCount(5)}>Add 5</button>
            </div>





            {/*function calling*/}
            <button onClick={()=>handleDelete(42)}>Delete Item 42</button>

            {/*function calling*/}
            {/* Incorrect: this calls the function immediately*/}
            {/*<button onClick={()=>greetStudent("Bibi")}>Click</button>*/}


        </>
        )
}