import { motion } from "framer-motion";
import { Link } from "lucide-react";

const Banner = () => {
    const letters = [
        { char: "F", color: "text-red-500" },
        { char: "a", color: "text-orange-500" },
        { char: "v", color: "text-yellow-500" },
        { char: "o", color: "text-green-500" },
        { char: "r", color: "text-blue-500" },
        { char: "i", color: "text-indigo-500" },
        { char: "t", color: "text-purple-500" },
        { char: "e", color: "text-pink-500" },
    ];

    return (
        <div className="h-[80vh]  flex items-center justify-center bg-yellow-50 mx-20 rounded-2xl my-10"  style={{ backgroundImage: "url('https://source.unsplash.com/1920x1080/?foods')" }}>
            <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="text-center"
            >
                <h1 className="text-5xl font-bold mb-4 text-black">
                    Share Your&nbsp;
                    {letters.map((letter, index) => (
                        <span key={index} className={`${letter.color}`}>
                            {letter.char}
                        </span>
                    ))}
                    &nbsp;foods!
                </h1>
                <p className="text-lg text-gray-600 mb-6">Connect with others through colorful meals & smiles.</p>
                

            </motion.div>
            
        </div>
    );
};

export default Banner;
