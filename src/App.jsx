import { useState } from "react";


function App() {
  const [Name, setName] = useState('');
  const [Email, setEmail] = useState('');
  const [Password, setPassword] = useState('');
  const [users, setusers] = useState([]);

  const handlesubmit = (e) =>{
    e.preventDefault();

    const user = {Name,Email,Password};
    console.log(users);

    setusers([... users, user ]);
    setEmail('');
    setName('');
    setPassword('');
    console.log(users);

  }

  return (
    <>

    <form action="" onSubmit={handlesubmit} className="grid grid-cols-1 gap-2 items-start">

     <div className="p-10 bg-amber-50 mx-5">

      <input type="text"
            value={Name}
            className="border-2"
            placeholder="Enter Name"
            onChange={(e) => setName(e.target.value)}/>
      

      <input type="text"
            value={Email}
            className="border-2"
            placeholder="Enter Name"
            onChange={(e) => setEmail(e.target.value)}/>

      <input type="text" 
             value={Password}
             className="border-2 " 
              placeholder="Enter Name"
              onChange={(e) => setPassword(e.target.value)}/>
             

      </div>

       <button className="bg-amber-600" >Click This</button>
    </form>


    {/* userCard user = {users} */}

  
      
    </>
  )
}

export default App
