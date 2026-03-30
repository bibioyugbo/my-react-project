// import Student, {type StudentProps} from "./Student.tsx";
//
// export default function Component(){
//     // {isStudent:true}
//     const studentObject:StudentProps ={
//         age:200,
//         name:"Bibi",
//         isStudent:true
//     }
//     return(
//         <>
//             {/*<Student name={"Tolu"} age={10} isStudent={true}/>*/}
//             <Student isStudent={true} age={100} name={"Dozei"}/>
//
//             <Student {...studentObject} />
//         </>
//     )
// }
//
//
//
// function joinStrings(name:string, ...otherDetails:string[]){
//     console.log(name, otherDetails)
// }
// const studentDetals = {name:"Tolu", gender:"Grl", age:50, details:"anything"};
// const strnginfo = ["Girl", "50", "anything"];
//
//
// joinStrings("Tolu", ...strnginfo )
// // joinStrings("Tolu", "Girl", "50", "anything" )