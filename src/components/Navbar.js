import React from "react";

function Navbar() {
  return (
    <nav style={{background:"#111",color:"#fff",padding:"15px",display:"flex",justifyContent:"space-between"}}>
      <h2>My Portfolio</h2>

      <div>
        <a href="#home" style={{margin:"10px"}}>Home</a>
        <a href="#about" style={{margin:"10px"}}>About</a>
        <a href="#skills" style={{margin:"10px"}}>Skills</a>
        <a href="#projects" style={{margin:"10px"}}>Projects</a>
        <a href="#contact" style={{margin:"10px"}}>Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;