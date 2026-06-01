import { useState } from 'react'
// import { useAuth } from '../auth/AuthContext'

// export default function UserDashboard() {
//   console.log("user dashboard" , useAuth());
//   const { user, logout } = useAuth()
//   const [profile, setProfile] = useState(null)

//   return (
//     <div style={{ padding: '2rem' }}>
//       <h1>Dashboard</h1>
//       <p>Welcome, {user?.username}</p>

//       <button onClick={logout}>Logout</button>
      
//     </div>
//   )
// }

import { useAuth } from '../auth/AuthContext'

export default function UserDashboard() {

  const { user, logout } = useAuth()

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Dashboard</h1>

      <p>
        Welcome, {user?.email || user?.username}
      </p>

      <button onClick={logout}>
        Logout
      </button>
    </div>
  )
}