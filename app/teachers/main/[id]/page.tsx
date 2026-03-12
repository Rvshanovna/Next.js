import { mainTeachers } from "../../data"

const SingleMainTeacher = ({ params }: { params: { id: string } }) => {
  const teacher = mainTeachers.find(item => item.id === Number(params.id))

  if (!teacher) {
    return <div className="text-center mt-20 text-xl">Teacher topilmadi</div>
  } 

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-100 to-purple-100 p-10">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-87.5 text-center hover:shadow-2xl transition">
        <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center rounded-full bg-blue-500 text-white text-3xl font-bold">
          {teacher.firstName[0]}
        </div>

        <h1 className="text-2xl font-bold text-gray-800 mb-2">{teacher.firstName} {teacher.lastName}</h1>
        <p className="text-gray-500 mb-4">Teacher ID: #{teacher.id}</p>
        <p className="text-lg text-gray-700"> Age: <span className="font-semibold">{teacher.age}</span></p>
        <div className="mt-6 text-sm text-blue-600 font-medium"> Main Teacher</div>
      </div>
    </div>
  )
}

export default SingleMainTeacher