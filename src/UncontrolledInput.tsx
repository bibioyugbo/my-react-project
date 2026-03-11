import { useRef,} from "react";

export default function UncontrolledNameInput() {
    const inputRef = useRef<HTMLInputElement>(null);


    function handleSearch() {
        const searchTerm = inputRef.current?.value;
        console.log("Searching for:", searchTerm);
    }


    return (
        <div>
            {/*<input type="text" ref={inputRef} />*/}
            {/*<button onClick={handleClick}>Get Name</button>*/}


            {/*In your example, the value lives only in the DOM, not in React.*/}
            {/*So React isn't tracking it, which means:*/}

            {/*No React state updates*/}

            {/*No re-renders*/}

            {/*Nothing to inspect in React DevTools*/}

            <input type="text" ref={inputRef} placeholder="Search..." />
            <button onClick={handleSearch}>Search</button>
        </div>





    );
}