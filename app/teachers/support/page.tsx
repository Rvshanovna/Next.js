import Link from "next/link"
import { supportTeachers } from "../data"

const SupportTeachers = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-gray-100 to-blue-100 p-10">

      <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">
        Support Teachers
      </h1>

      <div className="flex justify-center flex-wrap gap-8">
        {supportTeachers.map((teacher) => (
          <Link
            key={teacher.id}
            href={`/teachers/support/${teacher.id}`}
            className="border border-gray-200 bg-white p-6 rounded-xl w-57.5 shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300"
          >
            <p className="text-sm text-gray-500 mb-2">
              #{teacher.id} • Yosh: {teacher.age}
            </p>

            <h2 className="text-lg font-semibold text-gray-800">
              {teacher.firstName} {teacher.lastName}
            </h2>

            <div className="mt-4 text-blue-600 text-sm font-medium">
              View Profile →
            </div>
          </Link>
        ))}
      </div>

    </div>
  )
}

export default SupportTeachers