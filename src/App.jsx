import React from 'react'
import { useState , useEffect } from 'react'


function App() {
  
  const [darkTheme , setDarkTheme] = useState(false);

  useEffect(() => { 
    if(darkTheme){
      document.body.style.backgroundColor = 'white';
      document.getElementById('button').style.backgroundColor='black';
      document.getElementById('button').style.color='white';
    }
    else{
      document.body.style.backgroundColor = 'black';
      document.getElementById('button').style.backgroundColor='white';
      document.getElementById('button').style.color='black';
    }}, [darkTheme])

  const Toggle = () => {
    setDarkTheme(!darkTheme);
  }

  return (
  <div >
    <button onClick={Toggle} id='button'>Switch Theme</button>
  </div>
    
  )
}

export default App