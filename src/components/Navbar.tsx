'use client';
import { motion } from "framer-motion";
import Link from "next/link";
export default function Navbar() {
    return (
        <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className={`navbar shadow-xl bg-white text-black`}>
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li><Link href={'/tyre-collection'} className=" text-lg uppercase">TYRES</Link></li>

                        <li><Link href={'about-us'} className=" text-lg uppercase">About</Link></li>
                    </ul>
                </div>
                <Link href={'/'} className="bg-transparent border-none text-2xl uppercase font-black text-gray-700 p-2 rounded-sm hover:bg-base-300">FTH</Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    <li><Link href={'/tyre-collection'} className=" text-lg uppercase">Tyres</Link></li>
                    <li><Link href={'about-us'} className=" text-lg uppercase">About</Link></li>
                </ul>
            </div>
            <div className="navbar-end">
                <Link href={'/contact'} className=" bg-base-300 btn uppercase rounded-sm">Contact</Link>
            </div>
        </motion.div>
    )
}