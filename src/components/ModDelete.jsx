import { useContext } from "react"
import Contexto from "../context/Contexto"
import { borrarProductoAPI } from "../services/productosAPIs"

function ModDelete({id,borrarProducto,setBorrando}){
    
    let {token} = useContext(Contexto)
    
    return <div className="modal-borrar">
                <div>
                    <button onClick={ () => {
                        borrarProductoAPI(id, token)
                        .then( borrarProducto(id) )
                        .catch(e => console.log(e))
                    } }>borrar</button>
                    <button onClick={ () => setBorrando(false) }>cancelar</button>
                </div>
            </div>
}

export default ModDelete