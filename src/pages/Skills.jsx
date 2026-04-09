import { useState, useEffect } from 'react';

const Skills = () => {
  const [users, setUsers] = useState([]);
  const skills = ["OOP(C++/JAVA)","PYTHON", "DSA", "HTML","JAVA SCRIPT(Basics)","CSS","MySQL"];

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div className="page">
      <h1>Skills</h1>
      <div className="skills-grid">
        {skills.map((skill, i) => <span key={i} className="skill-badge">{skill}</span>)}
      </div>
      <h2>Users from API</h2>
      <table className="user-table">
        <thead>
          <tr><th>Name</th><th>Email</th></tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}><td>{user.name}</td><td>{user.email}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default Skills;