import { motion } from 'framer-motion';
import { Link } from 'react-router';
import hero from '../assets/hero.png';
function Home() {
    return (
        <div className="">
            <section className="bg-linear-to-br from-blue-50 to-gray-100 py-28">
                <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center">
                    <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
                        <h1 className="text-5xl font-extrabold leading-tight text-gray-900 mb-6">
                            Build Stronger with
                            <span className="text-blue-700"> ACROW Formwork</span>
                        </h1>
                        <p className="text-gray-700 text-lg mb-6 max-w-xl">
                            Flexible, reliable, and cost-effective formwork solutions for every project.
                        </p>
                        <Link to="/product" className="px-6 py-3 bg-blue-700 text-white rounded shadow hover:bg-blue-800 transition text-lg">
                            Explore System
                        </Link>
                    </motion.div>

                    <motion.img
                        src={hero}
                        alt="Construction"
                        className="rounded-xl shadow-lg"
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    />
                </div>
            </section>

            <section className="max-w-6xl mx-auto px-4 py-16">
                <motion.h2
                    className="text-3xl font-bold mb-8 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                >
                    Featured System
                </motion.h2>

                <motion.div
                    className="p-6 bg-white border rounded shadow hover:shadow-xl transition mx-auto max-w-xl text-center"
                    whileHover={{ scale: 1.03 }}
                >
                    <h3 className="text-xl font-semibold mb-2">Acrow H20 & Soldier System</h3>
                    <p className="text-gray-600 text-sm mb-4">Formwork for walls, columns & curved structures.</p>
                    <Link to="/product" className="text-blue-700 font-medium hover:underline">View Details →</Link>
                </motion.div>
            </section>
        </div>
    );
}
export default Home;
