const Education = () => {
  const educationData = [
    { year: "2024 - 2028", degree: "B.Tech(CSE)", school: "Dhemaji Engineering College" },
    { year: "2021 - 2023", degree: "Higher Secondary", school: "National Pioneer Senior Secondary School" },
    { year: "2020", degree: "HSLC", school: "Navodaya Jatiya Vidyalaya" }
  ];

  return (
    <div className="page">
      <h1>Education Timeline</h1>
      <div className="timeline">
        {educationData.map((item, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3>{item.degree}</h3>
              <p>{item.school}</p>
              <span className="year">{item.year}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Education;