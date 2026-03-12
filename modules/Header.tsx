"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

const Header = () => {
  const location = usePathname()
  const [active, setActive] = useState(location)
  
  return (
    <header className="bg-black flex items-center gap-5 justify-center text-white p-5">
      <Link className={`${active == "/" ? "text-red-500" : ""}`} onClick={() => setActive("/")} href="/"> Home</Link>
      <Link className={`${active == "/teachers" ? "text-red-500" : ""}`} onClick={() => setActive("/teachers")} href="/teachers">Teachers</Link>
      <Link className={`${active == "/students" ? "text-red-500" : ""}`} onClick={() => setActive("/students")} href="/students">Students</Link>
      <Link className={`${active == "/debt-students" ? "text-red-500" : ""}`} onClick={() => setActive("/debt-students")} href="/debt-students">Debt students</Link>
    </header>
  )
}

export default Header