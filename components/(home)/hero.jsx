"use client";
import Image from "next/image";
import HeroSociable from "./ui/hero-sociable";
import Link from "next/link";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
    return (
        <div id="home" className="slider-area slider-bg-color over-hidden">
            <div
                className="single-slider slider-height over-hidden position-relative xxl-device-width bg-cover no-repeat"
                style={{
                    backgroundImage: "url('/images/slider/slider-bg.jpg')",
                }}
            >
                <div className="position-absolute w-100 h-100 z-index1">
                    <Image
                        height={74}
                        width={88}
                        className="hero-shape hero-shape1 position-absolute d-none d-lg-inline-block"
                        src="/images/shape/shape1.png"
                        alt="shape"
                        priority
                    />
                    {/* /hero-shape1 */}
                    <Image
                        height={44}
                        width={53}
                        className="hero-shape hero-shape2 position-absolute d-none d-lg-inline-block"
                        src="/images/shape/shape2.png"
                        alt="shape"
                    />
                    {/* /hero-shape2 */}
                    <Image
                        height={29}
                        width={31}
                        className="hero-shape hero-shape3 position-absolute d-none d-lg-inline-block"
                        src="/images/shape/shape3.png"
                        alt="shape"
                    />
                    {/* /hero-shape3 */}
                    <Image
                        height={68}
                        width={65}
                        className="hero-shape hero-shape4 position-absolute d-none d-lg-inline-block"
                        src="/images/shape/shape4.png"
                        alt="shape"
                    />
                    {/* /hero-shape4 */}
                </div>
                {/* /parallax */}
                <div className="container slider-height d-flex align-items-center justify-content-center">
                    <div className="row justify-content-center align-items-center h-100">
                        <div className="col-12 d-flex align-items-center justify-content-center">
                            <div
                                className="slider-content text-center text-center position-relative z-index11"
                                data-aos="fade-right"
                                data-aos-duration={2200}
                                data-aos-delay={1000}
                            >
                                <h1 className="mb-15 white-text">
                                    <span className="sub-heading d-block text-uppercase primary-color mb-1">
                                        Hello I’m
                                    </span>
                                    Nihal{" "}
                                    <span className="hm2-m-hero-text-style">
                                        Chaurasia
                                    </span>
                                </h1>
                                <h2 className="text-capitalize white-text mb-45">
                                    Building
                                    <span className="d-text d-block d-sm-inline-block">
                                        <TypeAnimation
                                            className="typer primary-color d-inline-block pl-2"
                                            sequence={[
                                                "Scalable Backend Systems",
                                                1000,
                                                "Payment Platform Solutions",
                                                1000,
                                                "Secure Product Engineering",
                                                1000,
                                            ]}
                                            wrapper="span"
                                            speed={30}
                                            repeat={Infinity}
                                        />
                                    </span>
                                </h2>
                                {/* <Link
                                    href="/"
                                    className="btn position-relative over-hidden theme-bg text-uppercase transition5 mr-3"
                                >
                                    Hire Me
                                </Link>
                                <Link
                                    href="/"
                                    className="btn position-relative over-hidden bg-transparent main-border text-uppercase transition5"
                                >
                                    View Work
                                </Link> */}
                            </div>
                        </div>
                    </div>
                </div>
                {/* social media start */}
                <HeroSociable />
                {/* social media end */}
            </div>
        </div>
    );
}
