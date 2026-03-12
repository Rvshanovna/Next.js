import Link from "next/link"

const TeachersPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 via-white to-purple-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-12">Teachers</h1>
        <div className="flex justify-center gap-10 flex-wrap">
          <Link href="/teachers/main" className="bg-white border border-gray-200 p-10 rounded-2xl text-xl font-semibold shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300 w-55">
            Main Teachers
          </Link>

          <Link href="/teachers/support" className="bg-white border border-gray-200 p-10 rounded-2xl text-xl font-semibold shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300 w-55">
            Support Teachers
          </Link>
        </div>
      </div>
    </div>
  )
}

export default TeachersPage