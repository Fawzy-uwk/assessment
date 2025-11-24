import { motion } from "framer-motion";
import catalogue from "../assets/Acrow h20 _ solider for wall Cata(press)-Attached test (1).pdf";

function ProductPage() {
    return (
        <div className="pt-28 max-w-6xl mx-auto px-4 pb-20">

            <motion.h1
                className="text-4xl font-bold mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                Acrow H20 & Soldier System
            </motion.h1>

            <motion.p
                className="text-gray-700 max-w-3xl mb-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
            >
                A versatile and economical formwork system combining H20 timber beams and steel soldiers, providing high strength, flexibility, and excellent concrete finishing.
            </motion.p>

            <section className="space-y-10">

                {/* System Description */}
                <motion.div
                    className="bg-white p-6 rounded-lg shadow border"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-2xl font-semibold mb-3">System Description</h2>
                    <p className="text-gray-700">
                        The Acrow H20 & Soldier System is a versatile formwork solution combining H20 timber beams, steel soldiers,
                        and plywood. It is designed for fast assembly, excellent load capacity, and flexibility, making it suitable for
                        walls, columns, and complex architectural geometries.
                    </p>
                </motion.div>

                {/* System Advantages */}
                <motion.div
                    className="bg-white p-6 rounded-lg shadow border"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-2xl font-semibold mb-3">System Advantages</h2>
                    <ul className="list-disc list-inside text-gray-700">
                        <li>Cost-effective system combining timber beams and steel soldiers.</li>
                        <li>Provides high-quality architectural concrete finishing (straight & curved walls).</li>
                        <li>High stiffness reduces number of tie rods and speeds up shuttering.</li>
                        <li>Economical due to low material cost.</li>
                        <li>Flexible for any wall height or layout.</li>
                        <li>Easily adjustable using soldier holes and splices.</li>
                    </ul>
                </motion.div>

                {/* System Features */}
                <motion.div
                    className="bg-white p-6 rounded-lg shadow border"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-2xl font-semibold mb-3">System Features</h2>
                    <ul className="list-disc list-inside text-gray-700">
                        <li>Strong connection between H20 beams and soldiers using H20 connection.</li>
                        <li>Quick panel linking through steel splices & wedges without heavy tools.</li>
                        <li>Compatible with tilt-up shores & push-pull props.</li>
                        <li>Suitable for both wall and column formwork.</li>
                        <li>DW16 tie system enhances tensile strength and reduces ties.</li>
                        <li>Safety accessories available (access brackets, handrails).</li>
                    </ul>
                </motion.div>

                {/* Components */}
                <motion.div
                    className="bg-white p-6 rounded-lg shadow border"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-2xl font-semibold mb-3">System Components</h2>
                    <ul className="list-disc list-inside text-gray-700">
                        <li>Steel Soldier (Waler)</li>
                        <li>H20 Timber Beams</li>
                        <li>H20 Beam-to-Soldier Connection</li>
                        <li>Steel Waler Splice & Wedges</li>
                        <li>Tilt-up Shores & Push-Pull Props</li>
                        <li>Corner Filler Panel</li>
                        <li>DW16 Tie Rod System (tie rods, wing nuts, cones, tubes, water stoppers)</li>
                        <li>Additional accessories: base plates, rivet pins, brackets, connectors</li>
                    </ul>
                </motion.div>

                {/* Applications */}
                <motion.div
                    className="bg-white p-6 rounded-lg shadow border"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-2xl font-semibold mb-3">Applications</h2>
                    <ul className="list-disc list-inside text-gray-700">
                        <li>Straight and curved concrete walls</li>
                        <li>Columns – rectangular & circular</li>
                        <li>Shafts and high vertical walls</li>
                        <li>Architectural curved elements</li>
                        <li>Industrial, commercial & residential projects</li>
                    </ul>
                </motion.div>

                {/* Related Projects */}
                <motion.div
                    className="bg-white p-6 rounded-lg shadow border"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-2xl font-semibold mb-3">Related Projects</h2>
                    <ul className="list-disc list-inside text-gray-700">
                        <li>Amaala Triple Bay Pump Station</li>
                        <li>RA257 Road Project – Kuwait</li>
                        <li>RA/245 Road Project – Kuwait</li>
                        <li>Somou Lamar Tower</li>
                        <li>Cairo Metro Line 4</li>
                        <li>Al Mahta Bridge</li>
                    </ul>
                </motion.div>

                {/* Related Systems */}
                <motion.div
                    className="bg-white p-6 rounded-lg shadow border"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-2xl font-semibold mb-3">Related Systems</h2>
                    <ul className="list-disc list-inside text-gray-700">
                        <li>Acrow Cuplock</li>
                        <li>Acrow Tech-Form</li>
                        <li>Acrow VMC</li>
                        <li>Acrow Shorbrace</li>
                        <li>Acrow Table Form</li>
                        <li>Acrow Climbing System</li>
                        <li>Acrow Circular Column</li>
                        <li>Acrow Vari Form</li>
                        <li>Acrow Ring Lock</li>
                        <li>Acrow European Prop</li>
                        <li>Acrow One Shutter Soldier</li>
                        <li>Acrow Big Steel Panel</li>
                        <li>Acrow Frame</li>
                    </ul>
                </motion.div>

            </section>

            <motion.section
                className="mt-12 text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
            >
                <a
                    href={catalogue}
                    download
                    className="px-7 py-3 bg-blue-700 text-white text-lg rounded shadow hover:bg-blue-900 transition"
                >
                    Download Catalogue
                </a>
            </motion.section>
        </div>
    );
}

export default ProductPage;
