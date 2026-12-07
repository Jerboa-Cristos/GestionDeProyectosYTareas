import { MoreVertical } from "lucide-react";
import { useState } from "react";
import { Link} from "react-router-dom";
import { eliminarSprint } from '../../services/sprintService'

function MenuSprint({ sprint, id_proyecto}) {
        const [abrirMenu, setAbrirMenu] = useState(false)



        const botonEliminarSprint = () => {
            const token = localStorage.getItem('token')

            if(!confirm('Seguro que quieres eliminar este sprint')) return

            eliminarSprint(id_proyecto, sprint.id, token)
            .then(respuesta => {
                window.location.reload()
            })
            .catch(error => {
                console.log('Error al eliminar el sprint', error)
            })
        }
        
        return (
            <div>
                <button
                className="p-1 hover:bg-turquesa hover:text-white transition-all rounded"
                onClick={(e) => {
                e.stopPropagation()
                setAbrirMenu(!abrirMenu)
                }}>
                    <MoreVertical size={20} className='text-white'/>
                </button>

                {abrirMenu && (
                    <div className="absolute top-10 right-8 bg-blueBase text-blueDark shadow-lg rounded-md border w-36 z-20">
                        <Link to={`/editar_sprint/${id_proyecto}/${sprint.id}`} 
                        className="rounded block w-full text-left px-4 py-2 hover:bg-GreenLite"
                        onClick={() => {
                        setAbrirMenu(false)
                        }}>
                            Editar Sprint
                        </Link>

                        <button
                        className="rounded w-full text-left px-4 py-2 hover:bg-red-400 text-BlueDarkDark"
                        onClick={() => {
                        setAbrirMenu(false)
                        botonEliminarSprint()
                        }}>
                            Eliminar
                        </button>
                    </div>
                )}
            </div>
        )
    }

    export default MenuSprint