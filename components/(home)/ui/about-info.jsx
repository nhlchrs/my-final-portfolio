export default function AboutInfo() {
    const detailsLeft = [
        ["Name", "Nihal Chaurasia"],
        ["Age", "28+ Years"],
        ["Occupation", "Software Development Lead"],
    ];

    const detailsRight = [
        ["Phone", "+91 8423864626"],
        ["Email", "chaurasia016@gmail.com"],
        ["Nationality", "Indian"],
    ];

    return (
        <div className="about-content position-relative mb-50">
            <div className="position-relative">
                <div className="title mb-20">
                    <span className="meta-text-color text-uppercase d-block mb-2 mt--5">
                        About Me
                    </span>
                    <h2 className="mb-20">I Build Modern Digital Experiences</h2>
                </div>
            </div>

            <p className="mb-20 about-intro">
                I’m Nihal Chaurasia, a developer focused on creating polished digital experiences that blend thoughtful design, reliable performance, and practical functionality.
            </p>
            <p className="mb-0">
                I enjoy turning ideas into clean, scalable products that make a real impact for people and businesses.
            </p>

            <div className="about-info-wrapper pt-30 pb-25 mt-30">
                <div className="row g-4">
                    <div className="col-12 col-lg-6">
                        <ul className="about-info list-unstyled mb-0">
                            {detailsLeft.map(([label, value]) => (
                                <li key={label} className="about-detail-item">
                                    <span className="about-detail-label jostMedium-font-family">
                                        {label}
                                    </span>
                                    <span className="about-detail-value">{value}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="col-12 col-lg-6">
                        <ul className="about-info list-unstyled mb-0">
                            {detailsRight.map(([label, value]) => (
                                <li key={label} className="about-detail-item">
                                    <span className="about-detail-label jostMedium-font-family">
                                        {label}
                                    </span>
                                    <span className="about-detail-value">{value}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            <div className="about-footer-content d-flex flex-wrap align-items-center justify-content-between mt-30">
               
                <div className="about-footer-content-right text-left">
                    <h6 className="d-inline-block text-uppercase mb-1 me-2">
                        Nihal Chaurasia
                    </h6>
                    <span className="openS-font-family meta-text-color">
                        Developer, Creator, Problem Solver
                    </span>
                </div>
            </div>
        </div>
    );
}
