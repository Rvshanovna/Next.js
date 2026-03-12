// import { TeacherType } from "@/@types"
// import Link from "next/link"

// export const teachers:TeacherType[] = [
//   {id:1, firstName:"Gulnoza", lastName:"Gulho'jayeva", age:26},
//   {id:2, firstName:"Go'zal", lastName:"Ergashboyeva", age:27},
//   {id:3, firstName:"Gulmira", lastName:"Gulmirzayeva", age:25},
//   {id:4, firstName:"Gulchexra", lastName:"Ergasheva", age:28},
//   {id:5, firstName:"Gulsanam", lastName:"Nasriddinova", age:21},
//   {id:6, firstName:"Gulhayo", lastName:"Mahkamova", age:35}
// ]
// const Teachers = () => {
//   return (
//     <div className="flex flex-wrap justify-center p-8 gap-5 cursor-pointer">
//       {teachers.map(item => (
//         <Link href={`/teachers/${item.id}`} key={item.id} className="p-5 w-75 rounded-md border border-black">
//           <p>#{item.id} - Yosh:{item.age}</p>
//           <h2>{item.firstName} - {item.lastName}</h2>
//         </Link>
//       ))}
//     </div>
//   )
// }

// export default Teachers


import { TeacherType } from "@/@types"

export const mainTeachers: TeacherType[] = [
  {id:1, firstName:"Gulnoza", lastName:"Gulho'jayeva", age:26},
  {id:2, firstName:"Go'zal", lastName:"Ergashboyeva", age:27},
  {id:3, firstName:"Gulmira", lastName:"Gulmirzayeva", age:25},
]

export const supportTeachers: TeacherType[] = [
  {id:4, firstName:"Gulchexra", lastName:"Ergasheva", age:28},
  {id:5, firstName:"Gulsanam", lastName:"Nasriddinova", age:21},
  {id:6, firstName:"Gulhayo", lastName:"Mahkamova", age:35},
]