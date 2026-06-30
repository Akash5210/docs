import { useEffect, useState } from 'react'
// import reactLogo from './assets/react.svg'
import './App.css'
import Homepage from './components/Homepage'
import localDummyData from './dummyData.json'

function App() {
  const [personDetails, setPersonDetails] = useState([])
  // const fetchDummyData = async () => {
  //   try {
  //     const res = await fetch("https://dummyjson.com/users")
  //     const result = await res.json()
  //     return result.users
  //   } catch (err) {
  //     console.log(err)
  //     return []
  //   }
  // }

  useEffect(() => {
    const loadData = async () => {
      // const dummyData = await fetchDummyData();
      const dummyData = localDummyData.users;
      if(dummyData.length > 0)
        setPersonDetails(dummyData.slice(0,15))
      console.log(dummyData)
    }
    loadData()
  }, [])
  return (
    <>
      <Homepage personDetails={personDetails} />
    </>
  )
}

export default App
