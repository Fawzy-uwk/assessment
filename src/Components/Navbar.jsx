import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import logo from '../assets/logo.png';
function Navbar() {
    return (
        <nav className="bg-white/90 backdrop-blur shadow fixed top-0 left-0 w-full z-50">
            <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                    <Link to="/" className="text-2xl font-bold tracking-tight text-blue-700">
                        <img className='h-12 scale-150 w-full' src={logo} alt='logo' />
                    </Link>
                </motion.div>
                <div className="flex gap-6 text-base font-semibold">
                    <Link to="/product" className="nav-link relative hover:text-blue-900 transition">H2O & Soldier System</Link>

                </div>
            </div>
        </nav>
    );
}
export default Navbar;