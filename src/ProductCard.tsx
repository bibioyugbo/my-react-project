// import type {Product} from "./Mapping.tsx";
//
// type ProductCardProps = {
//     product: Product
//     onClick: () => void
//     onSelect?: (product:Product) => void
// }
//
//
//
// export function ProductCard({ product, onSelect }: ProductCardProps) {
//     return (
//         <div style={{border:"2px solid white"}} className="card">
//             {/*<img src={product.image} alt={product.name} />*/}
//             <h3>{product.name}</h3>
//             <p>${product.price}</p>
//
//             {onSelect &&
//                 <button onClick={() => onSelect(product)}>
//                     View Product
//                 </button>
//             }
//
//         </div>
//     )
// }