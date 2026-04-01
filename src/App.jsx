
import './App.css'
import Countries from './component/countries'


const countriesPromise = fetch('https://openapi.programming-hero.com/api/all')
.then(res => res.json())




function App() {

  
  return (
    <>
        
        <Countries></Countries>

     
    </>
  )
}

export default App
