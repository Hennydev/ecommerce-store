import React from 'react'
type props ={
    icon:any;
    title:string;
    description:string;
}

const Policy = (props:props) => {
  return (
    <div className="flex flex-col items-center gap-4 p-4 ">
      <div className="text-4xl text-pink-500">{props.icon}</div>
      <div className='text-center '>
        <h3 className="font-semibold text-2xl">{props.title}</h3>
        <p className="text-md text-gray-600">{props.description}</p>
      </div>
    </div>
  )
}

export default Policy