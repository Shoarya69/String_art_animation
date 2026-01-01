import './App.css'
import StringArtCanvas from './components/circle'
import connections from "./components/connections.json"; // relative path

function App() {
  

  return (
    <>
     <StringArtCanvas
        totalPoints={300}
        connections={connections}
      />

    </>
  )
}

export default App
