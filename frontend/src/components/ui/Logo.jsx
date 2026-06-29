import React from 'react'
import { Link } from 'react-router-dom'
import { GiHorseHead } from "react-icons/gi";

const Logo = ({className}) => {
  return (
    <>
      <Link to={'/'} className={"flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0"+className}>
            <span className="p-4 text-xl bg-black rounded-full text-white">
              <GiHorseHead className="text-xl"/>
            </span>
            <span className="ml-3 text-xl">EcomFarm</span>
          </Link>
    </>
  )
}

export default Logo
