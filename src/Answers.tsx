// import { useState } from "react"
//
// const user = {
//     name: "John Doe",
//     age: 30,
//     email: "john.doe@example.com",
//
// }
//
// const updatedUser ={...user, city: "New York", age: 31}
// console.log(updatedUser)
//
// const sumNumbers = (...numbers: number[])=>{
//     return numbers.reduce((acc, curr)=> acc + curr, 0)
// }
//
//
// console.log(sumNumbers(...[1,2,3]))
//
// const [items, setItems] = useState<string[]>([]);
//
// const addItem = (item: string)=>{
//     setItems([...items, item])
// }
//
// const product = {
//     id: 101,
//     name: "Laptop",
//     price: 1200,
//     brand: "TechPro",
// };
//
// const {id,name, ...details} = product;
//
// type ButtonProps = {
//     label: string;
//     disabled?: boolean;
//     onClick: () => void;
// };
//
// const Button = (props: ButtonProps) => {
//     return <button disabled={props.disabled}>{props.label}</button>;
// };
//
// const buttonProps = {
//     label: "Submit",
//     disabled: false,
//     onClick: () => console.log("Clicked"),
// };
//
// <Button {...buttonProps} />
// const fruits = ["apple", "banana"];
// const vegetables = ["carrot", "spinach"];
// const grains = ["rice", "wheat"];
// const foodItems = [...fruits, ...vegetables, ...grains];