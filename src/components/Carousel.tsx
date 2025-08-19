"use client"
import React from "react";
import { Carousel } from "antd";

const CustomCarousel = () => {
    return (
        <div className="w-full max-w-3xl mx-auto">
            {/* <Carousel autoplay>
                <div>
                    <img
                        src="https://i.postimg.cc/3xzjKVv5/temp-Image-FPvi8u.avif"
                        alt="slide 1"
                        className="w-full h-[300px] md:h-[500px] object-cover rounded-lg"
                    />
                </div>
                <div>
                    <img
                        src="https://i.postimg.cc/Hkr41dj9/temp-Imageh-FS2-KY.avif"
                        alt="slide 2"
                        className="w-full h-[300px] md:h-[500px] object-cover rounded-lg"
                    />
                </div>
                <div>
                    <img
                        src="https://i.postimg.cc/rmkS44jf/temp-Imagei-JLV12.avif"

                        alt="slide 3"
                        className="w-full h-[300px] md:h-[500px] object-cover rounded-lg"
                    />
                </div>
                <div>
                    <img
                        src="https://i.postimg.cc/dtHmfLQ0/temp-Image-PApyql.avif"
                        alt="slide 4"
                        className="w-full h-[300px] md:h-[500px] object-cover rounded-lg"
                    />
                </div>
                <div>
                    <img
                        src="https://i.postimg.cc/rpW1zj1d/temp-Image-QC7-Za-P.avif"
                        alt="slide 5"
                        className="w-full h-[300px] md:h-[500px] object-cover rounded-lg"
                    />
                </div>
                <div>
                    <img
                        src="https://i.postimg.cc/3xzjKVv5/temp-Image-FPvi8u.avif"
                        alt="slide 6"
                        className="w-full h-[300px] md:h-[500px] object-cover rounded-lg"
                    />
                </div>
            </Carousel> */}
            <Carousel autoplay>

            </Carousel>
            <div className="carousel rounded-box space-x-2">
                <div className="carousel-item">
                    <img className=" w-[300px]"
                        src="https://i.postimg.cc/3xzjKVv5/temp-Image-FPvi8u.avif"
                        alt="Burger" />
                </div>
                <div className="carousel-item">
                    <img className=" w-[300px]"
                        src="https://i.postimg.cc/Hkr41dj9/temp-Imageh-FS2-KY.avif"
                        alt="Burger" />
                </div>
                <div className="carousel-item">
                    <img className=" w-[300px]"
                        src="https://i.postimg.cc/rmkS44jf/temp-Imagei-JLV12.avif"
                        alt="Burger" />
                </div>
                <div className="carousel-item">
                    <img className=" w-[300px]"
                        src="https://i.postimg.cc/dtHmfLQ0/temp-Image-PApyql.avif"
                        alt="Burger" />
                </div>
                <div className="carousel-item">
                    <img className=" w-[300px]"
                        src="https://i.postimg.cc/mr8HPncg/temp-Image-XOZzm1.avif"
                        alt="Burger" />
                </div>


            </div>
        </div>

    );
};

export default CustomCarousel;
