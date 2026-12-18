import { useEffect, useState } from "react"
import { Save , RotateCcw } from "lucide-react"
import MenuTop from "../../Layout/Menu/MenuTop"
import MenuProductOwner from "../../Layout/Com_ProductOwner/MenuProductOwner"
import Loading from '../../Layout/Loading';
import { useParams, useNavigate } from "react-router-dom"
import { actualizarProyecto, mostrarProyecto } from "../../services/proyectoService"
import { toast } from 'react-hot-toast';

function Editar_Proyecto (){
    const token = localStorage.getItem('token')
    const [errors, setErrors] = useState([])
    const [loading, setLoading] = useState(true);
    const [nombre, setNombre] = useState('')
    const [descripcion, setDescripcion] = useState('')
    const [fechaFin, setFechaFin] = useState('')
    
    const { id_proyecto } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        if (!token) return;
        
        const fetchProyecto = async () => {
        setLoading(true);
        mostrarProyecto(id_proyecto, token)
        .then(respuesta => {
            const proyecto = respuesta.data
            setNombre(proyecto.nombre)
            setDescripcion(proyecto.descripcion)
            setFechaFin(proyecto.fecha_fin?.split('T')[0] || '')
        }).catch(error => {
            console.log('Error al cargar el proyecto', error)
            toast.error('No se pudieron cargar los datos del de proyecto.')
        }).finally(() => {
            setLoading(false);
        })}
        fetchProyecto()
    }, [id_proyecto])


    const botonEditarProyecto = (e) => {
        e.preventDefault()
        const data = {
            nombre,
            descripcion,
            fecha_inicio: new Date().toISOString().split('T')[0],
            fecha_fin: fechaFin
        }

        //Test para guardar
         const validationErrors = []

        if(data.nombre === '') {
            validationErrors.push('El nombre no puede estar vacio.')
        }

        if(data.nombre.length > 100) {
            validationErrors.push('El nombre no puede tener más de 100 caracteres.')
        }

        if(data.descripcion === '') {
            validationErrors.push('La descripción no puede estar vacia.')
        }

        if(data.descripcion > 300) {
            validationErrors.push('La descripción no puede tener más de 300 caracteres.')
        }

        if(validationErrors.length > 0) {
        setErrors(validationErrors)
        return;
        }

        setErrors([])

        toast.promise(actualizarProyecto(id_proyecto, data, token), {
            loading: 'Editando proyecto...',
            success: 'Proyecto editado con éxito.',
            error: 'No se pudo editar el proyecto.'
        }).then(() => {
            navigate(`/lista_proyectos`)
        })
        .catch(error => {
            console.log('Error al editar proyecto', error)
            setErrors(error)
        })
    }

    function goBack() {
        navigate('/lista_proyectos')
    }

    if (loading) return <Loading />

    return(
    <div className="min-h-screen bg-blueDark p-2 lg:p-4 flex flex-col font-sans">
        <MenuTop rutaPerfil='/product_owner_profile'/>  
        <div className="flex flex-1 gap-4 overflow-hidden h-full pb-20 lg:pb-0">
            <MenuProductOwner/>
            <main className='flex-1 bg-white rounded-xl shadow-lg p-4 lg:p-8 overflow-y-auto flex flex-col gap-6'>
                <div className="flex-1 bg-blueDashboard rounded-xl shadow-lg p-4 sm:p-8 overflow-auto">
                    <form className="max-w-2xl mx-auto grid grid-cols-1 gap-4" onSubmit={botonEditarProyecto}>
                        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2 lg:mb-6 text-center lg:text-left">Editar Proyecto</h1>
                        {
                            errors.length > 0 && 
                            <div className="mb-6 p-3 md:p-4 bg-red-50 ring-2 border-red-500 text-red-700 rounded-lg shadow-sm w-full max-w-2xl mx-auto animate-fade-in">
                                <ul className="list-disc pl-7 space-y-1 text-xs md:text-sm font-medium">
                                    {errors.map((error, index) => 
                                    <li key={index} className="leading-tight">{error}</li>
                                    )}
                                    
                                </ul>
                            </div>
                        }
                        <div>
                            <label className="text-xs lg:text-sm font-bold text-white uppercase ml-1">Nombre</label>
                            <input
                                value={nombre} 
                                onChange={(e) => setNombre(e.target.value)}
                                type="text" 
                                className="rounded-md w-full mt-2 mb-2 p-1 bg-blueBase focus:ring-2 focus:ring-turquesa focus:outline-none"
                                required
                                placeholder="Nombre del proyecto. Máximo 100 caracteres."/>
                            <p className="text-BlueDarkDark text-sm text-right wrap-break-words">
                                {nombre.length}/{100}
                            </p>
                        </div>

                        <div>
                            <label className="text-xs lg:text-sm font-bold text-white uppercase ml-1">Descripción</label>
                            <textarea
                                value={descripcion}
                                onChange={(e) => setDescripcion(e.target.value)} 
                                className="rounded-md w-full mt-2 mb-2 p-1 bg-blueBase focus:ring-2 focus:ring-turquesa focus:outline-none"
                                placeholder="Descripción del proyecto. Máximo 300 caracteres"/>
                            <p className="text-BlueDarkDark text-sm text-right wrap-break-words">
                                {descripcion.length}/{300}
                            </p>
                        </div>

                        <div>
                            <label className="text-xs lg:text-sm font-bold text-white uppercase ml-1">Fecha de finalización</label>
                            <input 
                                value={fechaFin}
                                onChange={(e) => setFechaFin(e.target.value)}
                                type="date" 
                                className="rounded-md w-full mt-2 mb-2 p-1 bg-blueBase focus:ring-2 focus:ring-turquesa focus:outline-none"/>
                        </div>

                        <div className="flex flex-col lg:flex-row justify-between items-center w-full max-w-2xl">
                            <button type='submit'
                                className="w-full lg:w-auto bg-blueBase text-blueDark font-bold px-4 py-3 rounded-xl hover:bg-turquesa 
                                    hover:text-white transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95">
                                <Save size={20} />
                                Guardar cambios
                            </button>
                            <button onClick={goBack}
                                className="text-blueDark hover:scale-110 transition-transform p-2"
                                title="Volver atrás">
                                <RotateCcw size={40} strokeWidth={2.5} />
                            </button>
                        </div>
                    </form>   
                </div>
            </main>
        </div>      
    </div>
    )
}

export default Editar_Proyecto
