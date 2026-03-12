const singleStudent = async ({params}:{params:{slug:string[]}}) => {
  const {slug} = await params
  console.log(slug)

  return (
    <div>{slug[0]}</div>
  )
}

export default singleStudent