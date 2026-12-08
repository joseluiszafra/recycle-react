import { useState } from "react";

const CLOUD_NAME = "d2cscfkk";
const UPLOAD_PRESET = "recycle";

function Images({imagenes, setImagenes}) {
    let [subiendo, setSubiendo] = useState(false);

    const handleFileChange = async (e) => {
        const archivos = Array.from(e.target.files);
        if (archivos.length === 0) return;

        // Respetar el límite máximo de 5 imágenes en total
        const espacioDisponible = 5 - imagenes.length;
        const archivosASubir = archivos.slice(0, espacioDisponible);

        if (archivosASubir.length === 0) {
            alert("Ya alcanzaste el máximo de 5 imágenes.");
            return;
        }

        setSubiendo(true);

        try {
            const promesas = archivosASubir.map(async (archivo) => {
                const formData = new FormData();
                formData.append("file", archivo);
                formData.append("upload_preset", UPLOAD_PRESET);

                const res = await fetch(
                `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
                {
                    method: "POST",
                    body: formData,
                }
                );

                const data = await res.json();
                return data.secure_url; // URL final de la imagen en Cloudinary
            });

            const nuevasUrls = await Promise.all(promesas);
            setImagenes((prev) => [...prev, ...nuevasUrls]);
        } catch (error) {
            console.error("Error subiendo imágenes:", error);
            alert("Hubo un error al subir las imágenes.");
        } finally {
            setSubiendo(false);
            e.target.value = ""; // Permite volver a seleccionar el mismo archivo si se borró
        }
    };

    const eliminarImagen = (index) => {
        setImagenes(imagenes.filter((_, i) => i !== index));
    };

    return <>
        <div>
            <input type="file" accept="image/*" multiple onChange={handleFileChange} disabled={subiendo || imagenes.length >= 5} />
            {subiendo && <p>Subiendo imágenes...</p>}

            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                {imagenes.map((url, index) => (
                    <div key={index} style={{ position: "relative" }}>
                        <img src={url} alt={`Preview ${index + 1}`} style={{ width: "80px", height: "80px", objectFit: "cover" }} />
                        <button type="button" onClick={() => eliminarImagen(index)}> X </button>
                    </div>
                ))}
            </div>
        </div>
    </>
}

export default Images