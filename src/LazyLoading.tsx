// import {type ChangeEvent, useState} from "react";
// import {nationalities} from "list-of-nationalities"
//
// export default function LazyLoading() {
//     const [query, setQuery] = useState("");
//     const [results, setResults] = useState<string[]>([]);
//
//
//     function handleClick() {
//         import("./lazy-loading-files/math.ts").then((module) => {
//             const result = module.add(2, 3);
//             console.log("Result:", result);
//         });
//     }
//     //
//     // function loadAdminTools(user: { role:string }) {
//     //
//     //     if (user.role === "admin") {
//     //         import("./lazy-loading-files/admin.ts").then((module) => {
//     //             module.initAdminPanel();
//     //         });
//     //     }
//     // }
//
//
//     // error handling
//     async function loadAdminTools(user: { role: string }) {
//         if (user.role !== "admin") return;
//
//         try {
//             const module = await import("./lazy-loading-files/admin.ts");
//             module.initAdminPanel();
//         } catch (e) {
//             console.error("Failed to load admin tools:", e);
//             alert("Could not load admin tools. Try again.");
//         }finally {
//             alert("Process was completed");
//         }
//     }
//
//     async function handleSearch(e: ChangeEvent<HTMLInputElement>) {
//         const value = e.target.value;
//         setQuery(value);
//         if (value === "") {
//             setResults([]);
//             return;
//         }
//         // Dynamic import only happens when user types
//         const module = await import("./lazy-loading-files/fuseExample");
//
//         // When promise resolves, it gives a module export object looks like this
//         // {
//         // default: /* the default export */,
//         //     namedExport1: /* named export */,
//         //     namedExport2: /* named export */,
//         // ...
//         // }
//
//
//         const Fuse = module.default;
//
//
//         const students = new Fuse(nationalities);
//         const searchResults = students.search(value);
//
//         setResults(searchResults);
//     }
//
//     return (
//         <div>
//             {/*Load module dynamically without async*/}
//             {/*<button onClick={handleClick}>*/}
//             {/*    Load Math Module*/}
//             {/*</button>*/}
//
//             {/*<button onClick={() => loadAdminTools({ role: "admin" })}>*/}
//             {/*    Load Admin Tools*/}
//             {/*</button>*/}
//
//
//             {/*Load module dynamically with async*/}
//             <div style={{ padding: 20 }}>
//                 <h2>Dynamic Import Search Example</h2>
//                 <input
//                     type="text"
//                     value={query}
//                     onChange={handleSearch}
//                     placeholder="Type to search..."
//                     style={{ padding: 8, width: 200 }}
//                 />
//                 <ul>
//                     {results.map((item) => (
//                         <li key={item}>{item}</li>
//                     ))}
//                 </ul>
//             </div>
//
//
//
//         </div>
//     );
// }
//
