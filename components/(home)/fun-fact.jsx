import { experience } from "@/data/site";
import FactExperienceCard from "./ui/fact-experience-card";
import Image from "next/image";

export default function FunFact() {
    return (
        <div
            className="fun-fact-area fun-fact-bg position-relative over-hidden pt-150 pb-120"
            data-aos="fade-up"
            data-aos-duration={1800}
        >
            <div className="container">
                <div className="row">
                    <div className="col-xl-5 col-lg-6 col-md-12 col-sm- col-">
                        <div className="fun-fact-content mb-50 mr-lg-2 mr-xl-0">
                            <div className="position-relative">
                                <div className="title">
                                    <span className="meta-text-color text-uppercase d-block mb-1 mt--5">
                                        Fun Facts
                                    </span>
                                    <h2 className="mb-30 text-white">
                                        I Build Reliable Software for High-Impact Products
                                    </h2>
                                </div>
                            </div>
                            <p>
                                I design and deliver secure, scalable software solutions across payments, cloud platforms, and enterprise products. My work spans backend engineering, system architecture, and modern delivery practices that support critical business operations.
                            </p>
                        </div>
                    </div>
                    <div className="col-xl-6 offset-xl-1 col-lg-6 col-md-12 col-sm- col-">
                        <div className="row justify-content-center align-items-center">
                            {/* fun fact exp. card start */}
                            {experience?.map((item, i) => (
                                <div
                                    key={i}
                                    className="col-xl-6 col-lg-6 col-md-6 col-sm-6 col-10"
                                >
                                    <FactExperienceCard data={item} />
                                </div>
                            ))}
                            {/* fun fact exp. card end */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
