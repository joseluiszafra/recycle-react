import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from "./pages/Home.jsx"
import AddProduct from './pages/AddProduct.jsx'
import Login from './pages/Login.jsx'
import MyProducts from './pages/MyProducts.jsx'
import MyAccount from './pages/MyAccount.jsx'
import AddUser from './pages/AddUser.jsx'
import Contexto from './context/Contexto.jsx'

const router = createBrowserRouter([
  {
    path : "/",
    element : <Home />,
    errorElement : <h1>not found 404...</h1>
  },
  {
    path : "/login",
    element : <Login />
  },
  {
    path : "/add",
    element : <AddProduct />
  },
  {
    path :"/my-products",
    element : <MyProducts />
  },
  {
    path :"/add-user",
    element : <AddUser />
  },
  {
    path :"/my-account",
    element : <MyAccount />
  }
])

function App() {
  let [token,setToken] = useState(() => localStorage.getItem("token") || "")

  return <Contexto.Provider value={ {token,setToken} }>
            <RouterProvider router={router}/>
          </Contexto.Provider>
}

export default App
