import {useState, useEffect} from 'react'
import { mostrarComentarios, guardarComentario } from '../../services/comentarioService'
import { Send } from "lucide-react"
import ElementComentario from './ElementComentario'
import { toast } from 'react-hot-toast'

const SeccionComentario = ({idTarea}) => {
    const token = localStorage.getItem('token');
    const [comentarios, setComentarios] = useState([])
    const [escribiendo, setEscribiendo] = useState(false)

    useEffect(() => {
        if(idTarea && token) {
            mostrarComentarios(idTarea, token).then(res=> {
                setComentarios(res.data);
            }).catch(err=>{
                console.error('Error al cargar los comentarios: ', err)
                toast.error('No se pudieron cargar los comentarios.')
            });
        }
    }, [idTarea, token])

    const comEliminado = (idEliminado) => {
        setComentarios(prev => prev.filter(c=> c.id !== idEliminado))
    }

    const comActualizado = (idActualizado, nuevoTexto) => {
        setComentarios(prev => prev.map(c => c.id === idActualizado ? {...c, texto: nuevoTexto} : c))
    }

//#region Cosas del form
    const [formData, setFormData] = useState({
        id_tarea: idTarea,
        texto: '', 
    })

    const handleChange = (e) => {
    const {name, value} = e.target;
    setFormData({
        ...formData,
        [name]: value.trim().slice(0, 300)
    })}

    const GuardarComentario = async (e) => {
        e.preventDefault()
        e.stopPropagation()
        toast.promise(guardarComentario(formData, token), {
            loading: 'Guardando comentario...',
            success: 'Comentario guardado correctamente',
            error: 'No se pudo guardar el comentario.'
        }).then(res => {
            const newComentario = res.data
            setComentarios(prevComentarios => [...prevComentarios, newComentario]);
            setFormData({...formData, texto:''})
            setEscribiendo(false)
        }).catch(err => {
            console.error('No se pudo guardar el comentario', err)
        })
    }
//#endregion


    return (
        <div>
            <div className="mb-4 ">
                <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">Comentarios</h2>
            </div>
            <div className=" rounded-lg h-auto">
                <form onSubmit={GuardarComentario} className='flex flex-col gap-2 item-center'>
                    <textarea name='texto'
                    value={formData.texto}
                    onChange={handleChange}
                    onFocus={()=>setEscribiendo(true)}
                    onBlur={()=>{if(formData.texto.trim() === '') setEscribiendo(false)}}
                    maxLength={300}
                    className="w-full bg-white rounded-xl p-4 font-semibold text-blueDark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 min-h-25 resize-none" placeholder='Añadir comentario. Máximo 300 caracteres.'>
                    </textarea>
                    <p className="text-BlueDarkDark text-sm text-right wrap-break-words">
                        {formData.texto.length}/{300}
                    </p>
                    {escribiendo ? (
                        <div className="flex justify-start">
                        <button type='submit' className="w-full lg:w-auto bg-blueBase text-blueDark font-bold px-4 py-3 rounded-xl hover:bg-turquesa 
                                        hover:text-white transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95">
                            <Send size={20}/>
                            <span>Enviar</span>
                        </button>
                        </div>) : null
                    }
                </form>
            </div>
            <div className="mt-6">
                {comentarios.toReversed().map(comentario => (
                    <ElementComentario key={comentario.id} id={comentario.id} user={comentario.autor} text={comentario.texto} fecha={comentario.updated_at} onDeleteSuccess={comEliminado} onUpdateSuccess={comActualizado}/>
                ))}
            </div>
        </div>
    )
}

export default SeccionComentario