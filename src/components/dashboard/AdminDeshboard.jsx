import React from 'react'
import Header from '../other/Header'
import AllTask from '../other/AllTask'
import CreateTask from '../other/CreateTask'

const AdminDeshboard = (props) => {
  return (
    <div className='h-screen w-full p-7'>
    <Header changeUser={props.changeUser}/>
    <CreateTask/>
    <AllTask/>
    </div>
    
  )
}

export default AdminDeshboard
