import { Menubar } from 'primereact/menubar';
import { MenuItem } from 'primereact/menuitem';
export default function Navbar(){
    
    const items: MenuItem[] = [
        {
            label: 'Home',
            icon: 'pi pi-home'
        },
        {
            label: 'About',
            icon: 'pi pi-info-circle'
        },
        {
            label: 'Projects',
            icon: 'pi pi-file-edit'
        },
        {
            label: 'Skills',
            icon: 'pi pi-crown'
        },
        {
            label: 'Experience',
            icon: 'pi pi-building-columns'
        },
        {
            label: 'Contact',
            icon: 'pi pi-link'
        }
        
    ];

    return (
            <header>
                <Menubar className="!bg-transparent !border-none" model={items} />
            </header>
            
    )
}