import React, { useEffect } from 'react'
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';


const Notification = () => {

  const data = useSelector(state => (state.activeuser.value));
  let navigate = useNavigate()

  useEffect(() => {
    if (data == null) {
      navigate("/login")

    }

  }, [])

  return (
    <div>Notification</div>
  )
}

export default Notification