import  { useState } from 'react';

export default function Simpleform() {
  const [name, setName] = useState('');
  
  const Change = (a) => {
    setName(a.target.value);
  };

  const Submit = (a) => {
    a.preventDefault();
    setName('');
  };

  return (
    <div style={{textAlign: "center", marginTop: "50px"}}>
      <form onSubmit={Submit}>
        <input
          id="nameInput"
          type="text"
          value={name}
          onChange={Change}
          placeholder="Enter your name"
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
