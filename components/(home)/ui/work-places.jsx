export default function WorkPlaces() {
    const workplaces = [
        {
            name: "Brillio",
            client: "Client: McAfee Payments Team",
            role: "Sr. Software Development Lead (MERN & AWS)",
            location: "Gurugram, India",
            period: "Jun 2025 – Present",
        },
        {
            name: "Delimp Technology Private Limited",
            client: "",
            role: "MERN Stack Developer",
            location: "Noida, India",
            period: "Apr 2021 – Jun 2025",
        },
        {
            name: "Studytonight Private Limited",
            client: "",
            role: "Web Developer",
            location: "Noida, India",
            period: "May 2019 – Feb 2021",
        },
    ];

    return (
        <div className="mt-60">
            <div className="title mb-25">
                <span className="meta-text-color text-uppercase d-block mb-2">
                    Previous Work Places
                </span>
                <h3 className="mb-0">Career Journey</h3>
            </div>

            <div className="row g-4">
                {workplaces.map((item) => (
                    <div key={item.name} className="col-12 col-md-6 col-lg-4">
                        <div
                            className="p-4 border rounded-3 h-100"
                            style={{ borderColor: "rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.03)" }}
                        >
                            <p className="meta-text-color text-uppercase mb-2" style={{ fontSize: "12px", letterSpacing: "0.14em" }}>
                                {item.period}
                            </p>
                            <h5 className="mb-2">{item.name}</h5>
                            <p className="mb-2 text-white-50">{item.location}</p>
                            {item.client ? <p className="mb-2">{item.client}</p> : null}
                            <p className="mb-0">{item.role}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
