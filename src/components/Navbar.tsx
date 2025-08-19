'use client';
import { motion } from "framer-motion";
import Link from "next/link";
export default function Navbar() {
    return (
        <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="navbar shadow-2xl bg-white/10 backdrop-blur-xs text-white">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li><Link href={'/tyre-collection'} className=" text-lg">Items</Link></li>

                        <li><Link href={'about-us'} className=" text-lg">About</Link></li>
                    </ul>
                </div>
                <Link href={'/'} className="bg-transparent border-none text-xl text-white">Fatema Tyre House</Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    <li><Link href={'/tyre-collection'} className=" text-lg">Items</Link></li>

                    <li><Link href={'about-us'} className=" text-lg">About</Link></li>
                </ul>
            </div>
            <div className="navbar-end">
                <a className="btn bg-white/5 text-white">Contact</a>
            </div>
        </motion.div>
    )
}