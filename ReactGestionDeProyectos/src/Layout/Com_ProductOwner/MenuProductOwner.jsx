import {Home, FolderKanban } from 'lucide-react'
import SideMenu from '../Menu/SideMenu'

const itemsMenuProductOwner = [
    { index: 0, icono: Home, texto: "Panel", ruta: "/product_owner_dashboard" },
    { index: 1, icono: FolderKanban, texto: "Proyectos", ruta: "/lista_proyectos" }
]

function MenuProductOwner() {
    return <SideMenu items={itemsMenuProductOwner} />
}

export default MenuProductOwner