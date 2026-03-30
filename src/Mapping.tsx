// import {ProductCard} from "./ProductCard.tsx";
//
// export type Product = {
//     id: number
//     name: string
//     price: number
// }
//
//
// type Student = {
//     id:number
//     name:string
//     age:number
// }
//
// export default function Mapping(){
//
//     const products: Product[] = [
//         {
//             id: 1,
//             name: "Wireless Headphones",
//             price: 120,
//         },
//         {
//             id: 2,
//             name: "Smart Watch",
//             price: 95,
//         },
//         {
//             id: 3,
//             name: "Bluetooth Speaker",
//             price: 60,
//         }
//     ]
//
//     const students: Student[] = [
//         { id: 1, name: "Bibi", age: 22 },
//         { id: 2, name: "Tunde", age: 24 },
//         { id: 3, name: "Ada", age: 21 }
//     ];
//
//     const productCards = products
//         .filter((product=>product.name.includes("b")))
//         .map(product => (
//         <ProductCard
//             key={product.id}
//             product={product}
//             // onSelect={handleSelect}
//         />
//     ))
//
//     const fruits:string[] = [
//         "Apple",
//         "Banana",
//         "Mango"
//     ];
//
//     //
//     // arrayName.map((i,index)=>(
//     //     <>{i}</>
//     // ))
//
//     return(
//         <>
//             <div>
//                 {/*<h2>Fruit List</h2>*/}
//
//                 {/*{fruits.map((fruit,index) => (*/}
//                 {/*    <p key={index}>{fruit},{index}</p>*/}
//                 {/*))}*/}
//
//                 {/*Use () when returning JSX directly*/}
//
//                 {/*Use {} when you need extra logic*/}
//                 {/*When using {}, you must write return.*/}
//
//                 {/*{fruits.map((fruit) => {*/}
//                 {/*    console.log(fruit);*/}
//                 {/*    const isActive = fruit.includes('p')*/}
//                 {/*    return <p className={isActive? "active-style":"normal-style"}>{fruit},{isActive}</p>;*/}
//                 {/*})}*/}
//
//                 {/*/!*mapping an object*!/*/}
//                 {/*{students.map((student) => (*/}
//                 {/*    <div key={student.id}>*/}
//                 {/*        <p>Name: {student.name}</p>*/}
//                 {/*        <p>Age: {student.age}</p>*/}
//                 {/*    </div>*/}
//                 {/*))}*/}
//
//
//                {/*Inline list*/}
//                 <div style={{gap:"15px", display:"flex", flexDirection:"column"}}>
//                     {products.map(product => (
//                         <ProductCard
//                             key={product.id}
//                             product={product}
//                             // onSelect={handleSelect}
//                         />
//                     ))}
//                 </div>
//
//                 {/*Extracted list*/}
//                 <h2>Products</h2>
//
//                 <div className="product-grid">
//                     {productCards}
//                 </div>
//
//
//             </div>
//         </>
//     )
// }