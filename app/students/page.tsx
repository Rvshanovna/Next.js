import Link from "next/link"

const Students = () => {
  const students = [
    {id:1, firstName:"Inomjon", lastname:"Ibrohimov", age:15},
    {id:2, firstName:"Izzatbek", lastname:"Ergashev", age:15},
    {id:3, firstName:"Ibrohim", lastname:"Berdiyev", age:15},
    {id:4, firstName:"Ikrom", lastname:"Abdumalikov", age:15},
    {id:5, firstName:"Ilyos", lastname:"Shukurov", age:15},
    {id:6, firstName:"Ismoil", lastname:"Mirzaha", age:15},
  ]

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-purple-100 p-10">
      <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">
        Students
      </h1>
      <div className="flex flex-wrap justify-center gap-8">
        {students.map(item => (
          <Link href={`/students/${item.firstName}`} key={item.id} className="bg-white border border-gray-200 p-6 rounded-xl w-57.5 shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              {item.firstName} {item.lastname}
            </h2>
            <p className="text-sm text-gray-500">
              Age: {item.age}
            </p>
          </Link>
        ))}
      </div>

    </div>
  )
}

export default Students