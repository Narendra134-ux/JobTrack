function Navbar({ activePage, onNavigate, onLogout }) {

    const menuItems = [
        {
            id: 'dashboard',
            label: 'Dashboard',
            icon: 'bi-grid-1x2-fill'
        },
        {
            id: 'applications',
            label: 'Applications',
            icon: 'bi-briefcase'
        },
        {
            id: 'add',
            label: 'Add Application',
            icon: 'bi-plus-circle'
        }
    ];

    return (
        <aside className="sidebar">

            <div className="sidebar-brand">
                <div className="brand-icon">
                    <i className="bi bi-briefcase-fill"></i>
                </div>

                <div>
                    <h4>JobTrack</h4>
                    <small>Career Workspace</small>
                </div>
            </div>

            <div className="sidebar-label">
                MAIN MENU
            </div>

            <nav className="sidebar-menu">

                {menuItems.map((item) => (

                    <button
                        key={item.id}
                        className={`sidebar-link ${
                            activePage === item.id ? 'active' : ''
                        }`}
                        onClick={() => onNavigate(item.id)}
                    >
                        <i className={`bi ${item.icon}`}></i>
                        <span>{item.label}</span>
                    </button>

                ))}

            </nav>

            <div className="sidebar-bottom">

                <button
                    className="sidebar-link logout-link"
                    onClick={onLogout}
                >
                    <i className="bi bi-box-arrow-right"></i>
                    <span>Logout</span>
                </button>

                <small>JobTrack v1.0</small>

            </div>

        </aside>
    );
}

export default Navbar;