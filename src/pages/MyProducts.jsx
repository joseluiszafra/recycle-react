import { useState,useEffect,useContext } from "react"
import { Link } from "react-router-dom"
import { obtenerMisProductos } from "../services/productosAPIs"
import {
    RiArrowLeftLine,
    RiLayoutGridLine,
    RiAddCircleLine,
    RiArchiveLine,
    RiCheckboxCircleLine,
    RiPauseCircleLine,
    RiPriceTag3Line,
    RiInformationLine,
    RiLockLine,
    RiArrowDownSLine
} from "@remixicon/react"
import Product from "../components/Product"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Contexto from "../context/Contexto"

const FILTROS_ESTADO = [
    { id: "todos", label: "Todos" },
    { id: "activos", label: "Activos" },
    { id: "pausados", label: "Pausados" }
]

const CATEGORIAS = [
    "Todas las categorías",
    "Moda",
    "Tecnología",
    "Hogar",
    "Deportes",
    "Otros"
]

function MyProducts() {
    let { token } = useContext(Contexto)
    let [productos, setProductos] = useState([])
    let [cargando, setCargando] = useState(true)
    let [error, setError] = useState(null)
    let [filtroEstado, setFiltroEstado] = useState("todos")
    let [categoriaActiva, setCategoriaActiva] = useState("Todas las categorías")

    useEffect(() => {
        if (!token) {
            setProductos([])
            setCargando(false)
            return
        }

        setCargando(true)
        setError(null)

        obtenerMisProductos(token)
            .then((datos) => setProductos(datos))
            .catch(() => setError("No se pudieron cargar tus productos. Inténtalo de nuevo."))
            .finally(() => setCargando(false))
    }, [token])

    function borrarProducto(id) {
        setProductos((prev) => prev.filter((producto) => producto._id != id))
    }

    function actualizarProducto(
        id,
        titulo,
        descripcion,
        precio,
        categoria,
        estado,
        imagenes,
        metodoEntrega,
        disponible
    ) {
        setProductos((prev) =>
            prev.map((producto) =>
                producto._id == id
                    ? {
                          ...producto,
                          titulo,
                          descripcion,
                          precio,
                          categoria,
                          estado,
                          imagenes,
                          metodoEntrega,
                          disponible
                      }
                    : producto
            )
        )
    }

    const totalProductos = productos.length
    const totalActivos = productos.filter((p) => p.disponible).length
    const totalPausados = productos.filter((p) => !p.disponible).length
    const valorActivo = productos
        .filter((p) => p.disponible)
        .reduce((acc, p) => acc + (Number(p.precio) || 0), 0)

    const valorFormateado = valorActivo.toLocaleString("es-ES", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    })

    const productosFiltrados = productos.filter((producto) => {
        const coincideEstado =
            filtroEstado === "todos" ||
            (filtroEstado === "activos" && producto.disponible) ||
            (filtroEstado === "pausados" && !producto.disponible)

        const coincideCategoria =
            categoriaActiva === "Todas las categorías" ||
            producto.categoria?.toLowerCase() === categoriaActiva.toLowerCase()

        return coincideEstado && coincideCategoria
    })

    const hayFiltrosActivos =
        filtroEstado !== "todos" || categoriaActiva !== "Todas las categorías"

    function limpiarFiltros() {
        setFiltroEstado("todos")
        setCategoriaActiva("Todas las categorías")
    }

    return <>
        <Header />

        <main className="my-products">
            {!token ? <>
                <div className="my-products__state-card">
                    <div className="my-products__state-icon">
                        <RiLockLine size={28} aria-hidden="true" />
                    </div>
                    <h1 className="my-products__state-title">
                        Inicia sesión para gestionar tus productos
                    </h1>
                    <p className="my-products__state-desc">
                        Esta sección privada muestra únicamente los artículos que has publicado con tu cuenta en Recycle.
                    </p>
                    <div className="my-products__state-actions">
                        <Link to="/login" className="btn-primary btn--shadow btn--nowrap">
                            Iniciar sesión
                        </Link>
                        <Link to="/add-user" className="btn-secondary">
                            Crear cuenta
                        </Link>
                    </div>
                </div>
            </> : <>
                <div className="block my-products__container">
                    <div className="my-products__header">
                        <div className="my-products__header-left">
                            <Link to="/" className="my-products__back">
                                <RiArrowLeftLine size={16} aria-hidden="true" />
                                <span>Volver al catálogo público</span>
                            </Link>

                            <span className="my-products__eyebrow">
                                <RiLayoutGridLine size={14} aria-hidden="true" />
                                <span>MI INVENTARIO · SOLO TUS PUBLICACIONES</span>
                            </span>

                            <h1 className="my-products__title">
                                Mis <span>productos</span>
                            </h1>

                            <p className="my-products__subtitle">
                                Administra, edita precios o pausa los artículos que tienes
                                publicados. Solo tú ves los controles de edición y borrado.
                            </p>
                        </div>

                        <Link to="/add" className="btn-primary btn--shadow btn--nowrap">
                            <RiAddCircleLine size={18} aria-hidden="true" />
                            <span>Publicar producto</span>
                        </Link>
                    </div>

                    <div className="my-products__stats" aria-label="Resumen de tu inventario">
                        <div className="my-products__stat-card">
                            <div className="my-products__stat-icon">
                                <RiArchiveLine size={20} aria-hidden="true" />
                            </div>
                            <div>
                                <span className="my-products__stat-label">Publicados</span>
                                <p className="my-products__stat-value">{totalProductos}</p>
                            </div>
                        </div>

                        <div className="my-products__stat-card">
                            <div className="my-products__stat-icon my-products__stat-icon--active">
                                <RiCheckboxCircleLine size={20} aria-hidden="true" />
                            </div>
                            <div>
                                <span className="my-products__stat-label">Activos</span>
                                <p className="my-products__stat-value">{totalActivos}</p>
                            </div>
                        </div>

                        <div className="my-products__stat-card">
                            <div className="my-products__stat-icon my-products__stat-icon--muted">
                                <RiPauseCircleLine size={20} aria-hidden="true" />
                            </div>
                            <div>
                                <span className="my-products__stat-label">Pausados</span>
                                <p className="my-products__stat-value">{totalPausados}</p>
                            </div>
                        </div>

                        <div className="my-products__stat-card">
                            <div className="my-products__stat-icon my-products__stat-icon--active">
                                <RiPriceTag3Line size={20} aria-hidden="true" />
                            </div>
                            <div>
                                <span className="my-products__stat-label">Valor activo</span>
                                <p className="my-products__stat-value">{valorFormateado} €</p>
                            </div>
                        </div>
                    </div>

                    <div className="my-products__toolbar">
                        <div className="my-products__pills" role="tablist" aria-label="Filtrar por estado">
                            {FILTROS_ESTADO.map((filtro) => {
                                const contador =
                                    filtro.id === "todos"
                                        ? totalProductos
                                        : filtro.id === "activos"
                                            ? totalActivos
                                            : totalPausados

                                return <>
                                    <button
                                        key={filtro.id}
                                        type="button"
                                        className={`my-products__pill ${
                                            filtroEstado === filtro.id
                                                ? "my-products__pill--active"
                                                : ""
                                        }`}
                                        onClick={() => setFiltroEstado(filtro.id)}
                                    >
                                        <span>{filtro.label}</span>
                                        <span className="my-products__pill-count">{contador}</span>
                                    </button>
                                </>
                            })}
                        </div>

                        <div className="my-products__toolbar-right">
                            <div className="my-products__select">
                                <select
                                    className="my-products__select-select"
                                    value={categoriaActiva}
                                    onChange={(e) => setCategoriaActiva(e.target.value)}
                                    aria-label="Filtrar por categoría"
                                >
                                    {CATEGORIAS.map((cat) => (
                                        <option key={cat} value={cat}>
                                            {cat}
                                        </option>
                                    ))}
                                </select>
                                <div className="my-products__select-arrow"><RiArrowDownSLine size={15}/></div>
                            </div>

                            <span className="my-products__count">
                                {productosFiltrados.length}{" "}
                                {productosFiltrados.length === 1 ? "resultado" : "resultados"}
                            </span>
                        </div>
                    </div>

                    {totalProductos > 0 && !cargando && !error && <>
                        <p className="my-products__owner-note">
                            <RiInformationLine size={16} aria-hidden="true" />
                            <span>
                                Usa los iconos de editar o eliminar en cada tarjeta para
                                actualizar la información o retirar un anuncio.
                            </span>
                        </p>
                    </>}

                    {cargando && <>
                        <p className="status">Cargando tus productos...</p>
                    </>}

                    {error && <>
                        <p className="status status--error">{error}</p>
                    </>}

                    {!cargando && !error && totalProductos === 0 && <>
                        <div className="my-products__state-card">
                            <div className="my-products__state-icon">
                                <RiArchiveLine size={28} aria-hidden="true" />
                            </div>
                            <h2 className="my-products__state-title">
                                Todavía no has publicado ningún producto
                            </h2>
                            <p className="my-products__state-desc">
                                Sube tu primer artículo en menos de dos minutos y dale una
                                segunda vida dentro de la comunidad.
                            </p>
                            <Link to="/add" className="btn-primary btn--shadow btn--nowrap">
                                <RiAddCircleLine size={18} aria-hidden="true" />
                                <span>Publicar mi primer artículo</span>
                            </Link>
                        </div>
                    </>}

                    {!cargando && !error && totalProductos > 0 && productosFiltrados.length === 0 && <>
                        <div className="my-products__state-card my-products__state-card--compact">
                            <h2 className="my-products__state-title">
                                No hay artículos con estos filtros
                            </h2>
                            <p className="my-products__state-desc">
                                Prueba otra combinación o restablece los filtros para ver
                                todo tu inventario.
                            </p>
                            {hayFiltrosActivos && (
                                <button
                                    type="button"
                                    className="btn-secondary"
                                    onClick={limpiarFiltros}
                                >
                                    Mostrar todos
                                </button>
                            )}
                        </div>
                    </>}

                    {!cargando && !error && productosFiltrados.length > 0 && <>
                        <ul className="product__gallery">
                            {productosFiltrados.map(
                                ({
                                    _id,
                                    titulo,
                                    descripcion,
                                    precio,
                                    categoria,
                                    estado,
                                    imagenes,
                                    metodoEntrega,
                                    disponible
                                }) => (
                                    <Product
                                        key={_id}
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
                                    />
                                )
                            )}
                        </ul>
                    </>}
                </div>
            </>}
        </main>

        <Footer />
    </>
}

export default MyProducts