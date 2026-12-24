import { useState } from 'react'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Home from "./pages/Home.jsx"
import NotFound from './pages/NotFound.jsx'
import AddProduct from './pages/AddProduct.jsx'
import Login from './pages/Login.jsx'
import MyProducts from './pages/MyProducts.jsx'
import ProductDetail from "./pages/ProductDetail"
import ProductNotFound from './pages/ProductNotFound.jsx'
import MyAccount from './pages/MyAccount.jsx'
import AddUser from './pages/AddUser.jsx'
import ComoFunciona from './pages/ComoFunciona.jsx'
import Seguridad from './pages/Seguridad.jsx'
import Privacidad from './pages/Privacidad.jsx'
import Terminos from './pages/Terminos.jsx'
import Contacto from './pages/Contacto.jsx'
import Contexto from './context/Contexto.jsx'

const router = createBrowserRouter([
  {
    path : "/",
    element : <Home />,
    errorElement : <NotFound />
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
    path: "/product/:id",
    element: <ProductDetail />,
    errorElement : <ProductNotFound />
  },
  {
    path :"/add-user",
    element : <AddUser />
  },
  {
    path :"/my-account",
    element : <MyAccount />
  },
  {
    path : "/como-funciona",
    element : <ComoFunciona />
  },
  {
    path : "/seguridad",
    element : <Seguridad />
  },
  {
    path : "/privacidad",
    element : <Privacidad />
  },
  {
    path : "/terminos",
    element : <Terminos />
  },
  {
    path : "/contacto",
    element : <Contacto />
  }
])

function App() {
  let [token,setToken] = useState(() => localStorage.getItem("token") || "")
  let [avatar,setAvatar] = useState(() => localStorage.getItem("avatar") || "")

  return <Contexto.Provider value={ {token,setToken,avatar,setAvatar} }>
            <RouterProvider router={router}/>
          </Contexto.Provider>
}

export default App
