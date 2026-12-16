import { useState, useRef } from "react"
import {
    RiImageAddLine,
    RiDeleteBinLine,
    RiLoader4Line
} from "@remixicon/react"

const CLOUD_NAME = "d2cscfkk"
const UPLOAD_PRESET = "recycle"
const MAX_FOTOS = 5

function Images({ imagenes = [], setImagenes }) {
    const [subiendo, setSubiendo] = useState(false)
    const [indiceActivo, setIndiceActivo] = useState(0)
    const [error, setError] = useState("")

    const inputAddRef = useRef(null)

    const indiceSeguro = indiceActivo < imagenes.length ? indiceActivo : 0
    const imagenPrincipal = imagenes[indiceSeguro] || ""

    const subirACloudinary = async (archivo) => {
        const formData = new FormData()
        formData.append("file", archivo)
        formData.append("upload_preset", UPLOAD_PRESET)

        const res = await fetch(
            `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
            {
                method: "POST",
                body: formData
            }
        )

        const data = await res.json()
        if (!data.secure_url) {
            throw new Error("No se pudo obtener la URL de Cloudinary")
        }
        return data.secure_url
    }

    const handleAgregarImagenes = async (e) => {
        const archivos = Array.from(e.target.files || [])
        e.target.value = ""
        if (archivos.length === 0) return

        setError("")
        const espacioDisponible = MAX_FOTOS - imagenes.length
        const archivosASubir = archivos.slice(0, espacioDisponible)

        if (archivosASubir.length === 0) {
            setError("Ya alcanzaste el máximo de 5 imágenes.")
            return
        }

        setSubiendo(true)

        try {
            const nuevasUrls = await Promise.all(
                archivosASubir.map((archivo) => subirACloudinary(archivo))
            )
            setImagenes((prev) => [...prev, ...nuevasUrls])
            if (imagenes.length === 0) setIndiceActivo(0)
        } catch (err) {
            console.error("Error subiendo imágenes:", err)
            setError("Hubo un error al subir las imágenes.")
        } finally {
            setSubiendo(false)
        }
    }

    const eliminarImagen = (index) => {
        const actualizadas = imagenes.filter((_, i) => i !== index)
        setImagenes(actualizadas)
        if (indiceActivo >= actualizadas.length) {
            setIndiceActivo(Math.max(0, actualizadas.length - 1))
        }
    }

    return (
        <div className="images-gallery">
            {imagenPrincipal ? (
                <div className="images-gallery__preview">
                    <img
                        src={imagenPrincipal}
                        alt={`Vista previa ${indiceSeguro + 1}`}
                        className="images-gallery__main-img"
                    />

                    <button
                        type="button"
                        className="images-gallery__delete-btn"
                        onClick={() => eliminarImagen(indiceSeguro)}
                        disabled={subiendo}
                        title="Eliminar esta foto"
                        aria-label="Eliminar fotografía"
                    >
                        <RiDeleteBinLine size={15} />
                    </button>

                    {subiendo && (
                        <div className="images-gallery__uploading-overlay">
                            <RiLoader4Line size={24} className="images-gallery__spin" />
                            <span>Subiendo a Cloudinary...</span>
                        </div>
                    )}
                </div>
            ) : (
                <button
                    type="button"
                    className="images-gallery__empty"
                    onClick={() => inputAddRef.current?.click()}
                    disabled={subiendo}
                >
                    {subiendo ? (
                        <>
                            <RiLoader4Line size={28} className="images-gallery__spin" />
                            <span>Subiendo imágenes...</span>
                        </>
                    ) : (
                        <>
                            <RiImageAddLine size={28} />
                            <span>Haz clic para subir hasta 5 fotografías</span>
                        </>
                    )}
                </button>
            )}

            <div className="images-gallery__thumbs">
                {imagenes.map((url, index) => (
                    <button
                        key={index}
                        type="button"
                        className={`images-gallery__thumb ${
                            index === indiceSeguro ? "images-gallery__thumb--active" : ""
                        }`}
                        onClick={() => setIndiceActivo(index)}
                        disabled={subiendo}
                    >
                        <img src={url} alt={`Preview ${index + 1}`} />
                    </button>
                ))}

                {imagenes.length < MAX_FOTOS && (
                    <button
                        type="button"
                        className="images-gallery__add-box"
                        onClick={() => inputAddRef.current?.click()}
                        disabled={subiendo}
                    >
                        <RiImageAddLine size={18} />
                        <span>Añadir</span>
                    </button>
                )}
            </div>

            <input
                ref={inputAddRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleAgregarImagenes}
                disabled={subiendo || imagenes.length >= MAX_FOTOS}
                hidden
            />

            {error && <p className="images-gallery__error">{error}</p>}
        </div>
    )
}

export default Images