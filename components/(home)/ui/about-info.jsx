export default function AboutInfo() {
    const detailsLeft = [
        ["Name", "Nihal Chaurasia"],
        ["Role", "Senior Software Development Lead"],
        ["Current", "Brillio • McAfee Payments Team"],
    ];

    const detailsRight = [
        ["Phone", "+91 8423864626"],
        ["Email", "chaurasia016@gmail.com"],
        ["Focus", "Backend Engineering • Cloud • Payments"],
    ];

    return (
        <div className="about-content position-relative mb-50">
            <div className="position-relative">
                <div className="title mb-20">
                    <span className="meta-text-color text-uppercase d-block mb-2 mt--5">
                        About Me
                    </span>
                    <h2 className="mb-20">I Build Secure, Scalable Software for Modern Enterprises</h2>
                </div>
            </div>

            <p className="mb-20 about-intro">
                I’m Nihal Chaurasia, a Senior Software Development Lead with experience building enterprise-grade web and backend solutions across payments, cloud, and product engineering. I currently work with Brillio and McAfee on high-scale payment systems, while my earlier experience includes full-stack development and platform delivery for fast-moving digital products.
            </p>
            <p className="mb-0">
                I enjoy translating complex requirements into reliable software solutions with strong engineering discipline and measurable impact.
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
                        Backend Engineering • Payments • Enterprise Software
                    </span>
                </div>
            </div>
        </div>
    );
}
