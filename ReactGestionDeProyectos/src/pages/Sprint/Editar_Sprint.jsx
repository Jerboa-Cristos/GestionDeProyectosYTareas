import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Save, RotateCcw } from "lucide-react"
import MenuTop from "../../Layout/Menu/MenuTop"
import MenuProductOwner from "../../Layout/Com_ProductOwner/MenuProductOwner"
import Loading from '../../Layout/Loading';
import { actualizarSprint, mostrarSprint } from "../../services/sprintService"
import { toast } from 'react-hot-toast'

function Editar_Sprint (){
    const token = localStorage.getItem('token')
    const [errors, setErrors] = useState([])
    const [loading, setLoading] = useState(true);
    const [nombre, setNombre] = useState('')
    const [meta_sprint, setMetaSprint] = useState('')
    const [fechaInicio, setFechaInicio] = useState('')
    const [fechaFin, setFechaFin] = useState('')
    const {id_proyecto, id_sprint} = useParams()
    
    const navigate = useNavigate()

    useEffect(() => {
        if (!token) return;
        
        const fetchTareas = async () => {
        setLoading(true);
        mostrarSprint(id_proyecto, id_sprint, token)
        .then(respuesta => {
            const sprint = respuesta.data
            setNombre(sprint.nombre)
            setMetaSprint(sprint.meta_sprint)
            setFechaInicio(sprint.fecha_inicio?.split('')[0] || '')
            setFechaFin(sprint.fecha_fin?.split('')[0] || '')
            toast.success('Sprint cargado con éxito')
        })
        .catch(error => {
            console.log('Error al cargar el sprint', error)
            toast.error('Error al cargar el sprint')
        }).finally(() => {
            setLoading(false);
        })}
        fetchTareas()
    }, [id_proyecto, id_sprint])


    const botonEditarSprint = (e) => {
        e.preventDefault()
        const data = {
            nombre, meta_sprint, fecha_inicio: fechaInicio, fecha_fin: fechaFin
        }

        //Test para guardar
        const validationErrors = []

        if(data.nombre.length === '') {
            validationErrors.push('El nombre no puede estar vacio.')
        }

        if(data.nombre.length > 100) {
            validationErrors.push('El nombre no puede tener más de 100 caracteres.')
        }

        if(data.meta_sprint.length > 300) {
            validationErrors.push('La meta del sprint no puede tener de 300 caracteres.')
        }

        if(data.fecha_inicio > data.fecha_fin) {
            validationErrors.push('La fecha de inicio no puede ser más tarde que la fecha de fin.')
        }

        let dateForm = new Date(data.fecha_inicio)
        let currentData = new Date()

        if(dateForm.setHours(0,0,0,0) < currentData.setHours(0,0,0,0)) {
            validationErrors.push('La fecha de inicio no puede ser antes del día actual.')
        }

        if(validationErrors.length > 0) {
        setErrors(validationErrors)
        return;
        }

        toast.promise(actualizarSprint(id_proyecto, id_sprint , data, token), {
            loading: 'Actualizando sprint...',
            success: 'Sprint actualizado con éxito.',
            error: 'No se pudo actualizar el sprint.'
        }).then(() => {
            navigate(`/mostrar_proyecto/${id_proyecto}`)
        })
        .catch(error => {
            console.log('Error al editar sprint', error)
        })
    }

    function goBack() {
        navigate(`/mostrar_proyecto/${id_proyecto}`)
    }

    if (loading) return <Loading />

    return(
        <div className='h-screen bg-blueDark p-4 flex flex-col'>
            <MenuTop rutaPerfil='/product_owner_profile'/>  
            <div className="flex flex-1 gap-4 overflow-hidden flex-col md:flex-row">
                <MenuProductOwner/>
            <main className="flex-1 bg-white rounded-xl shadow-lg p-4 sm:p-8 overflow-auto pb-24">
                <div className="flex-1 bg-blueDashboard rounded-xl shadow-lg p-4 sm:p-8 overflow-auto">
                    <form onSubmit={botonEditarSprint} className="max-w-2xl mx-auto grid grid-cols-1 gap-4">
                        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2 lg:mb-6 text-center lg:text-left">Editar Sprint</h1>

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
                            className="w-full rounded px-3 py-2 mt-1 bg-blueBase border border-BlueBaseDark"
                            required
                            placeholder="Título del sprint. Máximo 100 caracteres."/>
                            <p className="text-BlueDarkDark text-sm text-right wrap-break-words">
                                {nombre.length}/{100}
                            </p>
                        </div>

                        <div>
                            <label className="text-xs lg:text-sm font-bold text-white uppercase ml-1">Meta del Sprint</label>
                            <textarea
                            value={meta_sprint}
                            onChange={(e) => setMetaSprint(e.target.value)} 
                            name="meta_sprint" 
                            placeholder="Finalidad del sprint. Máximo 300 caracteres."
                            className=" w-full rounded px-3 py-2 mt-1 h-24 bg-blueBase">
                            </textarea>
                            <p className="text-BlueDarkDark text-sm text-right wrap-break-words">
                                {meta_sprint.length}/{300}
                            </p>
                        </div>
                        <div className="mb-2 flex flex-col lg:flex-row justify-between items-left lg:items-center gap-4 pt-2">
                            <label className="text-xs lg:text-sm font-bold text-white uppercase ml-1">Fecha Inicio</label>
                            <input 
                            value={fechaInicio}
                            onChange={(e) => setFechaInicio(e.target.value)}
                            type="date" 
                            name="fecha_inicio"  
                            className="rounded-md w-full mt-2 mb-2 p-1 bg-blueBase focus:ring-2 focus:ring-turquesa focus:outline-none"/>

                            <label className="text-xs lg:text-sm font-bold text-white uppercase ml-1">Fecha de finalización</label>
                            <input 
                            value={fechaFin}
                            onChange={(e) => setFechaFin(e.target.value)}
                            type="date" 
                            name="fecha_fin"  
                            className="rounded-md w-full mt-2 mb-2 p-1 bg-blueBase focus:ring-2 focus:ring-turquesa focus:outline-none"/>
                        </div>
                        
                        <div className="flex flex-col lg:flex-row justify-between items-center w-full max-w-2xl">
                            <button type='submit'
                            className="w-full lg:w-auto bg-blueBase text-blueDark font-bold px-4 py-3 rounded-xl hover:bg-turquesa 
                                    hover:text-white transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95">
                            <Save size={20}/>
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

export default Editar_Sprint