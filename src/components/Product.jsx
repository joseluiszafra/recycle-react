import { useState } from "react"
import { useLocation } from "react-router-dom"
import ModDelete from "./ModDelete"
import ModEdit from "./ModEdit"


function Product({id,titulo,descripcion,precio,categoria,estado,imagenes,metodoEntrega,disponible,borrarProducto,actualizarProducto}) {

    let [borrando,setBorrando] = useState(false)
    let [editando,setEditando] = useState(false)
    let location = useLocation()
    let misProductos = location.pathname === "/my-products"

    return <>
            <li className="product__container">
                <img src={imagenes[0]} alt="snoop" loading="lazy"/>
                <div>
                    <h3>{ titulo }</h3>
                    <p>{ descripcion }</p>
                    <div className="bottom">
                        <span>{ precio } €</span>
                        {/* {misProductos && (
                            <> */}
                                <button onClick={() => setEditando(true)}>editar</button>
                                <button onClick={() => setBorrando(true)}>borrar</button>
                            {/* </>
                        )} */}
                    </div>
                </div>
            </li>

            {
                editando ? <ModEdit id={id} titulo={titulo} descripcion={descripcion} precio={precio} categoria={categoria} estado={estado} imagenes={imagenes} metodoEntrega={metodoEntrega} disponible={disponible} actualizarProducto={actualizarProducto} setEditando={setEditando} /> : null
            }

            {
                borrando ? <ModDelete id={id} borrarProducto={borrarProducto} setBorrando={setBorrando} /> : null
            }
            </>
}

export default Product