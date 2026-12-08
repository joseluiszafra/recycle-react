import { useState,useContext } from "react"
import Images from "./Images"
import Contexto from "../context/Contexto"
import { actualizarProductoAPI } from "../services/productosAPIs"

function ModEdit({id,titulo,descripcion,precio,categoria,estado,imagenes,metodoEntrega,disponible,actualizarProducto,setEditando}){

    let {token} = useContext(Contexto)
    let [tempTitulo,setTempTitulo] = useState(titulo)
    let [tempDescripcion,setTempDescripcion] = useState(descripcion)
    let [tempPrecio,setTempPrecio] = useState(precio)
    let [tempCategoria,setTempCategoria] = useState(categoria)
    let [tempEstado,setTempEstado] = useState(estado)
    let [tempImagenes,setTempImagenes] = useState(imagenes)
    let [tempMetodoEntrega,setTempMetodoEntrega] = useState(metodoEntrega)
    let [tempDisponible,setTempDisponible] = useState(disponible)

    const handleMetodoEntregaChange = (opcion) => {
        if (tempMetodoEntrega.includes(opcion)) {
            // Si ya estaba marcada, la quitamos
            setTempMetodoEntrega(tempMetodoEntrega.filter((item) => item !== opcion));
        } else {
            // Si no estaba marcada, la agregamos
            setTempMetodoEntrega([...tempMetodoEntrega, opcion]);
        }
    };
    

    return <div className="modal-editar">
                <div className="container from__product">
                    <Images imagenes={tempImagenes} setImagenes={setTempImagenes}/>
                    <input type="text" placeholder="titulo" value={tempTitulo} onChange={ e => setTempTitulo(e.target.value) }/>
                    <textarea placeholder="descripcion" value={tempDescripcion} onChange={ e => setTempDescripcion(e.target.value) }/>
                    <div className="small__container">
                        <input type="number" placeholder="precio" value={tempPrecio} onChange={ e => setTempPrecio(Number(e.target.value)) }/>
                        <select name="categoria" id="categoria" value={tempCategoria} onChange={ e => setTempCategoria(e.target.value) } >
                            <option value="" disabled>-- Selecciona una categoria --</option>
                            <option value="Moda">Moda</option>
                            <option value="Tecnología">Tecnología</option>
                            <option value="Hogar">Hogar</option>
                            <option value="Deportes">Deportes</option>
                            <option value="Otros">Otros</option>
                        </select>
                        <select name="estado" id="estado" value={tempEstado} onChange={ e => setTempEstado(e.target.value) } >
                            <option value="" disabled>-- Selecciona el estado --</option>
                            <option value="Buen estado">Buen estado</option>
                            <option value="Aceptable">Aceptable</option>
                            <option value="Como nuevo">Como nuevo</option>
                            <option value="Nuevo">Nuevo</option>
                        </select>
                    </div>
                    <div className="small__container">
                        <p>Métodos de entrega (elige al menos uno):</p>
                        <label>
                            <input
                            type="checkbox"
                            checked={tempMetodoEntrega.includes("Envío a domicilio")}
                            onChange={() => handleMetodoEntregaChange("Envío a domicilio")}
                            />
                            Envío a domicilio
                        </label>

                        <label>
                            <input
                            type="checkbox"
                            checked={tempMetodoEntrega.includes("Entrega en persona")}
                            onChange={() => handleMetodoEntregaChange("Entrega en persona")}
                            />
                            Entrega en persona
                        </label>
                    </div>
                    <label>
                        ¿Esta disponlibe?
                        <input type="checkbox" placeholder="disponible" value={tempDisponible} onChange={ e => setTempDisponible(e.target.checked) }/>
                    </label>
                    <div className="small__container">
                        <button onClick={ () => {
                            actualizarProductoAPI(id,
                                {
                                    titulo : tempTitulo,
                                    descripcion : tempDescripcion,
                                    precio : tempPrecio,
                                    categoria : tempCategoria,
                                    estado : tempEstado,
                                    imagenes : tempImagenes,
                                    metodoEntrega : tempMetodoEntrega,
                                    disponible : tempDisponible
                                },
                                token)
                            .then( actualizarProducto(
                                    id,
                                    tempTitulo,
                                    tempDescripcion,
                                    tempPrecio,
                                    tempCategoria,
                                    tempEstado,
                                    tempImagenes,
                                    tempMetodoEntrega,
                                    tempDisponible
                                )
                            )
                            .catch(e => console.log(e))
                            setEditando(false) 
                        } }>Actualizar producto</button>
                        <button onClick={ () => setEditando(false) }>Cancelar cambios</button>
                    </div>
                </div>
            </div>
}

export default ModEdit