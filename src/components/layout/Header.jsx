import Navbar from './Navbar'
import "./header.css";

function Header(){
    return (
        <header className="site-header">
            <div className="site-logo">
                <a href="#" className="logo">elzero</a>
            </div>
            <Navbar />
        </header>
    )
}
export default Header;