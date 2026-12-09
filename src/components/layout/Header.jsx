import Navbar from './Navbar'
import ThemeToggle from './ThemeToggle'
import "./header.css";

function Header(){
    return (
        <header className="site-header">
            <div className="site-logo">
                <a href="#" className="logo">elzero</a>
            </div>
            <div className="site-actions">
                <Navbar />
                <ThemeToggle />
            </div>
        </header>
    )
}
export default Header;