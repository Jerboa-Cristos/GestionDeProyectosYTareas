import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Save , RotateCcw } from "lucide-react";
import MenuTop from '../../Layout/Menu/MenuTop'
import MenuProductOwner from "../../Layout/Com_ProductOwner/MenuProductOwner";
import { crearProyecto } from "../../services/proyectoService";
import { toast } from 'react-hot-toast'

function Crear_Proyecto() {
    const token = localStorage.getItem('token')
    const [errors, setErrors] = useState([])
    const [formData, setformData] = useState({
        nombre: '',
        descripcion: '',
        fecha_inicio: new Date().toISOString().split('T')[0],
        fecha_fin: '',
        
    })
    const navigate = useNavigate()

    const botonGuardarProyecto = (e) => {
        e.preventDefault()

        //Test para guardar.
        const validationErrors = []

        if(formData.nombre === '') {
            validationErrors.push('El nombre no puede estar vacio.')
        }

        if(formData.nombre.length > 100) {
            validationErrors.push('El nombre no puede tener más de 100 caracteres.')
        }

        if(formData.descripcion === '') {
            validationErrors.push('La descripción no puede estar vacia.')
        }

        if(formData.descripcion > 300) {
            validationErrors.push('La descripción no puede tener más de 300 caracteres.')
        }

        if(validationErrors.length > 0) {
        setErrors(validationErrors)
        return;
        }

        setErrors([])

        toast.promise(crearProyecto(formData, token), {
            loading: 'Creando proyecto...',
            success: 'Proyecto creado con éxito.',
            error: 'No se pudo crear el proyecto.'
        }).then(() => {
            navigate('/lista_proyectos')
        })
        .catch(error => {
            console.error('Error al crear del usuario: ', error)
        })
    }

    function goBack() {
        navigate('/lista_proyectos')
    }

    return ( 
    <div className="min-h-screen bg-blueDark p-2 lg:p-4 flex flex-col font-sans">
        <MenuTop rutaPerfil='/product_owner_profile'/>
        <div className="flex flex-1 gap-4 overflow-hidden h-full pb-20 lg:pb-0">
            <MenuProductOwner/>
            <main className='flex-1 bg-white rounded-xl shadow-lg p-4 lg:p-8 overflow-y-auto flex flex-col gap-6'>
                <div className="flex-1 bg-blueDashboard rounded-xl shadow-lg p-4 sm:p-8 overflow-auto">
                    <form className="max-w-2xl mx-auto grid grid-cols-1 gap-4" onSubmit={botonGuardarProyecto}>
                        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2 lg:mb-6 text-center lg:text-left">Crear de Proyecto</h1>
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
                            <label className="text-xs lg:text-sm font-bold text-white uppercase ml-1">Nombre del Proyecto</label>
                            <input
                            onChange={e => setformData({
                                ...formData, 
                                nombre: e.target.value
                            })} 
                            type="text" 
                            name="nombre" required 
                            className="rounded-md w-full mt-2 mb-2 p-1 bg-blueBase focus:ring-2 focus:ring-turquesa focus:outline-none"
                            placeholder="Nombre del proyecto. Máximo 100 caracteres."
                            />
                            <p className="text-BlueDarkDark text-sm text-right wrap-break-words">
                                {formData.nombre.length}/{100}
                            </p>
                        </div>

                        <div>
                            <label className="text-xs lg:text-sm font-bold text-white uppercase ml-1">Descripción del proyecto</label>
                            <textarea
                            onChange={e => setformData({
                                ...formData,
                                descripcion: e.target.value
                            })} 
                            name="descripcion" 
                            placeholder="Descripción del proyecto. Máximo 300 caracteres." 
                            className="rounded-md w-full mt-2 mb-2 p-1 bg-blueBase focus:ring-2 focus:ring-turquesa focus:outline-none">
                            </textarea>
                            <p className="text-BlueDarkDark text-sm text-right wrap-break-words">
                                {formData.descripcion.length}/{300}
                            </p>
                        </div>

                        <div>
                            <label className="text-xs lg:text-sm font-bold text-white uppercase ml-1">Fecha final</label>
                            <input
                            onChange={e => setformData({
                                ...formData,
                                fecha_fin: e.target.value
                            })} 
                            type="date" 
                            name="fecha_fin" 
                            className="rounded-md w-full mt-2 mb-2 p-1 bg-blueBase focus:ring-2 focus:ring-turquesa focus:outline-none"/>
                        </div>
                    
                        <div className="flex flex-col lg:flex-row justify-between items-center w-full max-w-2xl">
                            <button type='submit'
                            className="w-full lg:w-auto bg-blueBase text-blueDark font-bold px-4 py-3 rounded-xl hover:bg-turquesa 
                                    hover:text-white transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95">                            
                            <Save size={20} />
                            Guardar proyecto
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
    
export default Crear_Proyecto;