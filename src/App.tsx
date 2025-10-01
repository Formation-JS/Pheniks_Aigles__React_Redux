import './App.css'
import Counter from './components/ui/counter/counter';

function App() {

  return (
    <>
      <h1>React / Redux</h1>
      <Counter />
      <Counter step={99} />
    </>
  )
}

export default App
