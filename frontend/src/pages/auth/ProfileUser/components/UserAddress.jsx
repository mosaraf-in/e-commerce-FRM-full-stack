import React from 'react'
import { FaTrash} from "react-icons/fa";
import AddAddressModel from "./AddAddressModel"

const UserAddress = () => {
    const address = [
        {
            "id":1,
            "address": "Kolkata",
        },
        {
            "id":2,
            "address": "Hyderabad",
        }
    ]
  return (
    <>
      <div className="py-10">
        <div className="flex items-center justify-between mb-4">
            <h4 className="text-2xl font-bold ">Address</h4>
            <AddAddressModel/>
        </div>

            <div className="flex flex-col gap-y-3">
                     {
                    address.map((cur,i)=>{
                        return <div key={i} className='w-full py-2 border border-gray-200 bg-gray-100 rounded px-2 flex items-center justify-between'>
                            <div className="flex flex-col">
                                <h3 className="text-xl font-bold">Address {i+1}</h3>
                                <p className="text-xl text-zinc-600">{cur.address}</p>
                            </div>
                            <div className="flex item-center gap-x-2">
                                <FaTrash className='text-red-500'/>
                            </div>

                        </div>
                    })
                }
            </div>

      </div>
    </>
  )
}

export default UserAddress
