import Link from "next/link"
import { mainTeachers } from "../data"

const MainTeachers = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-purple-100 p-10">

      <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">Main Teachers</h1>

      <div className="flex justify-center flex-wrap gap-8">
        {mainTeachers.map((teacher) => (
          <Link key={teacher.id} href={`/teachers/main/${teacher.id}`} className="bg-white border border-gray-200 p-6 rounded-xl w-57.5 shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300">
            <p className="text-sm text-gray-500 mb-2">#{teacher.id} • Yosh: {teacher.age}
            </p>
            <h2 className="text-lg font-semibold text-gray-800">
              {teacher.firstName} {teacher.lastName}
            </h2>
          </Link>
        ))}
      </div>

    </div>
  )
}

export default MainTeachers