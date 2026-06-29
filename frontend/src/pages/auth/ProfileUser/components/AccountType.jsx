import React from 'react'
import clsx from 'clsx'
import { useAuthContext } from '@/context/AuthContext'
import { ROLE_TYPE } from "@/constant/auth.constant";
import { RiVerifiedBadgeFill } from "react-icons/ri";

const AccountType = () => {
    const {user} = useAuthContext()
    const Ac_type = [
        {
            "id": 1,
            "image":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF1ucrNzsjPiekF5wmtFI9KzacqqHp4sJR0w&s",
            "type": ROLE_TYPE.BUYER
        },
        {
            "id": 2,
            "image":"https://cdn-icons-png.freepik.com/512/4515/4515443.png",
            "type": ROLE_TYPE.SELLER
        }
    ]
  return (
    <>
        <h4 className="text-2xl py-3 font-bold ">Account Type</h4>
      <div className="grid grid-cols-2 gap-x-2">
        {
            Ac_type.map((cur,i)=>{
                return <div key={i} className={clsx('w-full p-2 rounded-xl bg-gray-100 relative', cur.type == user.role ? "border-blue-400 border-2" : "border border-gray-200")} title={cur.type}>
                    {user.role == cur.type &&  <RiVerifiedBadgeFill className='absolute text-2xl text-blue-500 right-4'/>}
                    <img src={cur.image} alt={cur.type} />
                </div>
            })
        }
      </div>
    </>
  )
}

export default AccountType
