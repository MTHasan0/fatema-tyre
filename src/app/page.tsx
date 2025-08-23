'use client';
import Carousel from "@/components/Carousel";
import { motion } from "motion/react"
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <motion.div
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className=" mb-10 bg-white">

        <div
          className="hero min-h-screen"
          style={{
            backgroundImage:
              "url(https://i.postimg.cc/hv574YgV/temp-Imagew-Pc-Ad-R.avif)",
          }}
        >

          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="hero-content text-neutral-content text-center">
            <div className="max-w-xl">
              <h1 className="mb-5 text-5xl font-bold">ফাতেমা টায়ার হাউস</h1>
              <p className="mb-5 text-3xl">
                "আপনার যাত্রা হোক আরও মসৃণ, আরও নিরাপদ"
              </p>
              <Link href={'/tyre-collection'} className=" btn bg-white/5 py-6 text-lg rounded-tl-2xl rounded-br-2xl border-1 border-gray-600 hover:bg-white/20 transition-colors duration-500 text-white">See Collection</Link>

            </div>
          </motion.div>
        </div>
      </motion.div >

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className=" w-28 mx-auto border border-gray-400 my-16"></motion.div>

      {/* Carousel section */}
      <section className="">
        <Carousel></Carousel>
      </section>
    </div>
  );
}
