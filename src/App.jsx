import React, { useEffect, useState , useContext} from 'react'
import Login from './components/Auth/Login'
import EmployeeDeshboard from './components/dashboard/EmployeeDeshboard'
import AdminDeshboard from './components/dashboard/AdminDeshboard'
import { getLocalStorage, setLocalStorage } from './utils/LocalStorage'
import { AuthContext } from './context/authProvider'



const App = () => {

  useEffect(()=>{
    setLocalStorage()
    getLocalStorage()
  },[])

  const [user, setUser] = useState(null)
  const [loggedInUser, setLoggedInUser] = useState(null)

  const [userData, setUserData] = useContext(AuthContext)

  useEffect(()=>{
    if(userData){
      const loggedInUser = localStorage.getItem("loggedInUser")
      if(loggedInUser){
        const userData = JSON.parse(loggedInUser)
        setUser(userData.role)
        setLoggedInUser(userData.data)
      }
    }
  },[userData]);

  
  const handleLogin = (email, password)=>{
    if(email == 'admin@me.com' && password== '123'){
      setUser("admin")
      localStorage.setItem('loggedInUser',JSON.stringify({role:'admin'}))
    }else if(userData && userData.find((e)=>email == e.email && password == e.password) ){
      const employee = userData.find((e)=>email == e.email && password == e.password)
      if(employee){
        setUser("employee")
        setLoggedInUser(employee)
        localStorage.setItem('loggedInUser',JSON.stringify({role:'employee'}))
      }
    }
    else{
      alert("Invalid")
    }
  }


  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''} 
      {user == "admin" ? <AdminDeshboard changeUser={setUser} /> : (user == "employee" ? <EmployeeDeshboard  changeUser={setUser} data={loggedInUser} />:null) }

    </>
  )
}

export default App
