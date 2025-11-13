import './App.css'
import login from './assets/components/login'
import Profile from './assets/components/profile'
import UserContextProvider from './assets/context/UserContextProvider'

function App() {
  

  return (
        <UserContextProvider> 
          <h1> hi hasnain context Api</h1>
          <login />
          <Profile />
         </UserContextProvider>
  )
}

export default App


