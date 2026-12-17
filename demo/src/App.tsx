import { useState } from 'react'

import School from './Components/School.tsx'


function App() {


  return (
    <>

      <School name="My School" subjects={['Mathe', 'Englisch', 'Deutsch']} />
      <School name="My School 2" subjects={['Mathe', 'Englisch', 'Deutsch']} />
    </>
  )
}

export default App
