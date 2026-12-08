import { useState,useEffect } from "react"
import Product from "../components/Product"
import Header from "../components/Header"
import Footer from "../components/Footer"
import { obtenerProductos } from "../services/productosAPIs"

function Home() {

    let [productos,setProductos] = useState([])

    useEffect(() => {
        obtenerProductos()
            .then(productos => setProductos(productos))
            .catch(e => console.log(e))
    }, [])

    function borrarProducto(id){
        setProductos(productos.filter( producto => producto._id != id))
    }

    function actualizarProducto(id,titulo,descripcion,precio,categoria,estado,imagenes,metodoEntrega,disponible){
        setProductos(productos.map( producto => {
            
            if(producto._id == id){
                producto.titulo = titulo
                producto.descripcion = descripcion
                producto.precio = precio
                producto.categoria = categoria
                producto.estado = estado
                producto.imagenes = imagenes
                producto.metodoEntrega = metodoEntrega
                producto.disponible = disponible
            }

            return producto
        }))
    }

    return <>
            <Header />
            <main>
                <h1>Segunda mano, primera opción.</h1>
                <ul className="product__gallery">
                    {
                        productos.map(({_id,titulo,descripcion,precio,categoria,estado,imagenes,metodoEntrega,disponible}) => <Product key={_id}
                                                            id={_id}
                                                            titulo={titulo}
                                                            descripcion={descripcion}
                                                            precio={precio}
                                                            categoria={categoria}
                                                            estado={estado}
                                                            imagenes={imagenes}
                                                            metodoEntrega={metodoEntrega}
                                                            disponible={disponible}
                                                            borrarProducto={borrarProducto}
                                                            actualizarProducto={actualizarProducto}
                                                    />)
                    }
                </ul>
            </main>
            <Footer />
            </>
}

export default Home