import React, {useCallback, useState} from 'react'
import {useDropzone} from 'react-dropzone'
import { FaCameraRetro } from "react-icons/fa";
import { PiUploadSimpleLight } from "react-icons/pi";
import { toast } from 'react-toastify';
import { axiosClient } from '@/utils/axiosClient'
import { useAuthContext } from '@/context/AuthContext'
import {CgSpinner} from "react-icons/cg"



const AvatarComponent = () => {

    const {user, fetchUserProfile} = useAuthContext()

    const sample_uri = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfE8XWOVe86hLGi8m9mgPTsva_KWjTHbT9iQ&s"
    const [loading,setLoading] = useState(false)

    const onDrop = useCallback(async(acceptedFiles) => {
        // Do something with the files
        if(acceptedFiles && acceptedFiles.length>0){
           
            try {
                setLoading(true)
                const formData = new FormData();
                formData.append("avatar",acceptedFiles[0])

                const response = await axiosClient.put("/auth/update-avatar",formData,{
                    headers:{
                        'Authorization':'Bearer '+ localStorage.getItem("token")
                    }
                })
                const data = await response.data
                await fetchUserProfile()
                toast.success(data.ms)
            } catch (error) {
                toast.error(error.response.data.detail || error.message)
            }finally{
                setLoading(false)
            }
        }
    }, [])
    const {getRootProps, getInputProps, isDragActive} = useDropzone({
        onDrop,
        multiple: false,
        accept: {
            'image/png': ['.png'],
            'image/jpeg': ['.jpg', '.jpeg'],
        }
    })

    return (
    <div {...getRootProps()} className='w-[200px] h-[200px] relative border border-gray-200 rounded-full p-1 mx-auto flex justify-center items-center'>
      <input {...getInputProps()} />
      {
        isDragActive ?
          <>
          <div className="flex items-center flex-col gap-y-2 ">
            <PiUploadSimpleLight className='text-2xl'/>
            <p>Upload Image</p>
          </div>
          </> :
    
        <>
        {
            loading ? <>
            <CgSpinner className="text-4xl animate-spin "/>
            </>:<img src={user?.avatar ?? sample_uri} className='w-full h-full rounded-full' alt=''/>
        }
        </>
      }
      <button type='button' className='p-2 text-xl rounded-full bg-blue-600 absolute -right-2 bottom-10 text-white'>
        <FaCameraRetro/>
      </button>
    </div>
  )
}

export default AvatarComponent
