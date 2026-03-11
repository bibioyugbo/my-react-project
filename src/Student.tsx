
 export type StudentProps = {
    name?:string,
    age?:number,
    isStudent?:boolean
}


export default function Student({ ...student}:StudentProps){
    // console.log("isStudent", isStudent)
    console.log("student", student)


    //spread
    const numbers = [1,2,3,4]
    const newNumbers = [...numbers, 5,6,7,8]
    console.log("New number array",newNumbers)

    //rest
    const person = {name:"Bibi", age:31, complexion:"caramel", height:"6'3", subject:"react", isGlasses:true, job:"teaching"}

    //destructuring
    const {name, age,complexion, height,...rest} = person
    console.log(name, age,complexion, height)

    console.log({...rest})
    console.log(rest)

    // console.log(JSON.stringify(rest))

    return(
        <>
            <div>
                
                {/*<p>Name: {name}</p>*/}
                {/*/!*<p>Age: {props.age}</p>*!/*/}
                {/*<p>IsStudent: {isStudent?"Yes, I'm a student":"No"}</p>*/}
                {/*/!*<p>IsStudent: {JSON.stringify(props.isStudent)}</p>*!/*/}
                {/*/!*<p>Name: {name}</p>*!/*/}
                {/*<p>Age: {age}</p>*/}
                {/*/!*<p>isStudent: {isStudent}</p>*!/*/}
            </div>
        </>
    )
}