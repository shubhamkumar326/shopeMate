import React, { useEffect, useState } from 'react'
import DashboardLayout from '../Components/DashboardLayout'
import axios from 'axios'

const Contacts = () => {
  const [messages,setMessage] = useState([])
  const api_url = import.meta.env.VITE_API_URL
  const fetchMessage = async()=>{
    try {
      const res = await axios.get(`${api_url}/api/message/get-message`)
      setMessage(res.data.contacts)
      console.log(res);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(()=>{
    fetchMessage()
  },[])
  return (
    <>
      <DashboardLayout>
      <table border='1' cellPadding='10' cellSpacing='0'>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Message</th>
        </tr>
        {
          messages?.map((item)=>(
            <tr key={item._id}>
              <td>{messages.name}</td>
              <td>{messages.email}</td>
              <td>{messages.phone}</td>
              <td>{messages.message}</td>
            </tr>
          ))
        }
      </table>
      </DashboardLayout>
    
    </>
  )
}

export default Contacts