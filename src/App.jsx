import { BrowserRouter, Routes, Route} from 'react-router-dom'
import Main from "./page/Main"
import Calc from "./page/Calc"
import Com11 from "./page/Com11"
import Student from "./page/StudentInfo"
import Props건내주기 from "./page/7일차_comp/자식건내주기"
import './App.css'

function App() {

  return (
    <div className='App'>
      <header className='App-header'>
        <BrowserRouter>
          <Routes>
            <Route path={"/"} element={<Main/>}></Route>
            <Route path={"/Calc"} element={<Calc />}></Route>
            <Route path={"/Com11"} element={<Com11 />}></Route>
            <Route path={"/Student"} element={<Student/>}></Route>
            <Route path={"/Props건내주기"} element={<Props건내주기/>}></Route>
          </Routes>
        </BrowserRouter>
      </header>
    </div>
  )
}

export default App
