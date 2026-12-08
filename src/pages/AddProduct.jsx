import { useState,useContext } from "react"
import { useNavigate } from "react-router-dom"
import Header from "../components/Header"
import Images from "../components/Images"
import Footer from "../components/Footer"
import Contexto from "../context/Contexto"
import { crearProductoAPI } from "../services/productosAPIs"


function  AddProduct(){

    let {token} = useContext(Contexto)
    let [error, setError] = useState(null)
    let [productos,setProductos] = useState([])
    let [titulo,setTitulo] = useState("")
    let [descripcion,setDescripcion] = useState("")
    let [precio,setPrecio] = useState("")
    let [categoria,setCategoria] = useState("")
    let [estado,setEstado] = useState("")
    let [imagenes,setImagenes] = useState([])
    let [metodoEntrega,setMetodoEntrega] = useState([])
    let [disponible,setDisponible] = useState(false)

    const navigate = useNavigate()

    function crearProducto(objProducto) {
        setProductos([...productos,objProducto])
    }

    const handleMetodoEntregaChange = (opcion) => {
        if (metodoEntrega.includes(opcion)) {
            // Si ya estaba marcada, la quitamos
            setMetodoEntrega(metodoEntrega.filter((item) => item !== opcion));
        } else {
            // Si no estaba marcada, la agregamos
            setMetodoEntrega([...metodoEntrega, opcion]);
        }
    };
    return <>
            <Header />
            <main>
            {token ? (
                <form className="from__product form__add" onSubmit={ e => {
                    e.preventDefault()
                    
                    return crearProductoAPI({titulo,descripcion,precio,categoria,estado,imagenes,metodoEntrega,disponible},token)
                    .then( respuesta => {
                        crearProducto({
                            _id : respuesta.id,
                            titulo,descripcion,precio,categoria,estado,imagenes,metodoEntrega,disponible
                        })
                        navigate("/", { replace: true })
                    })
                    .catch(() => setError("No se pudo crear el producto. Inténtalo de nuevo."))
                    

                } }>
                    <Images imagenes={imagenes} setImagenes={setImagenes}/>
                    <input type="text" placeholder="titulo" value={titulo} onChange={ e => setTitulo(e.target.value) } required/>
                    <textarea placeholder="descripcion" value={descripcion} onChange={ e => setDescripcion(e.target.value) } required/>
                    <div className="small__container">
                        <input type="number" placeholder="precio" value={precio} onChange={ e => setPrecio(Number(e.target.value)) } required/>
                        <select name="categoria" id="categoria" value={categoria} onChange={ e => setCategoria(e.target.value) } required>
                            <option value="" disabled>-- Selecciona una categoria --</option>
                            <option value="Moda">Moda</option>
                            <option value="Tecnología">Tecnología</option>
                            <option value="Hogar">Hogar</option>
                            <option value="Deportes">Deportes</option>
                            <option value="Otros">Otros</option>
                        </select>
                        <select name="estado" id="estado" value={estado} onChange={ e => setEstado(e.target.value) } required>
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
                            checked={metodoEntrega.includes("Envío a domicilio")}
                            onChange={() => handleMetodoEntregaChange("Envío a domicilio")}
                            />
                            Envío a domicilio
                        </label>

                        <label>
                            <input
                            type="checkbox"
                            checked={metodoEntrega.includes("Entrega en persona")}
                            onChange={() => handleMetodoEntregaChange("Entrega en persona")}
                            />
                            Entrega en persona
                        </label>
                    </div>
                    <label>
                        ¿Esta disponlibe?
                        <input type="checkbox" placeholder="disponible" value={disponible} onChange={ e => setDisponible(e.target.checked) }/>
                    </label>
                    <input type="submit" value="Guardar producto" />
                </form>
            ) : (
                <h2>Inicia sesion o crea una cuenta para empezar a vender</h2>
            )}
            {error && <p className="error">{error}</p>}
            </main>
            <Footer />
            </>
}

export default AddProduct