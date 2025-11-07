import React, { useContext } from 'react'
import { Sidebar } from './components/Siderbar'
import { Main } from './components/main'
import { geminicontext } from './context/context'

const App = () => {
  const value = useContext(geminicontext)
  
  return (
    <div className='flex'>
     <Sidebar/>
    <Main/>
    </div>
  )
}

export default App
