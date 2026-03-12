import { supportTeachers } from "../../data"

const SingleSupportTeacher = ({ params }: { params: { id: string } }) => {

  const teacher = supportTeachers.find((item) => item.id === Number(params.id))

  return (
    <div className="flex justify-center mt-20">
      <h1>{teacher?.firstName} - {teacher?.lastName}</h1>
      <p>Age: {teacher?.age}</p>
    </div>
  )
}

export default SingleSupportTeacher