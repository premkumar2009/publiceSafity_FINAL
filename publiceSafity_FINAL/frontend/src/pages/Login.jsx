
import {useState} from "react";
import {useNavigate} from "react-router-dom";
export default function Login(){
 const [mode, setMode] = useState("login"); // login or signup
 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");
 const [name, setName] = useState("");
 const [phone, setPhone] = useState("");
 const nav=useNavigate();

 function handleLogin(){
  fetch("/api/auth/login",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({email,password})
  })
   .then(async r=>{
     if(r.ok){ nav("/dashboard"); return; }
     const txt = await r.text().catch(()=>null);
     throw new Error(txt || 'Invalid login');
   })
   .catch(e=>alert(e.message || "Invalid login"));
 }

 function handleSignup(){
     if(!name || !email || !phone || !password) {
         alert("All fields are required");
         return;
     }
     fetch("/api/auth/signup", {
         method: "POST",
         headers: {"Content-Type": "application/json"},
         body: JSON.stringify({name, email, phone, password})
     })
     .then(async r => {
         if(r.ok) {
             alert("Signup successful! Please login.");
             setMode("login");
             return;
         }
         const txt = await r.text().catch(()=>null);
         throw new Error(txt || 'Signup failed');
     })
     .catch(e => alert(e.message));
 }

 return (
  <div className="card">
   <h2>👮 Police {mode === "login" ? "Login" : "Signup"}</h2>
   
   {mode === "signup" && (
       <>
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)}/>
        <input type="tel" maxLength={10} placeholder="Phone" value={phone} onChange={e=>setPhone(e.target.value.replace(/\D/g,'').slice(0,10))}/>
       </>
   )}
   
   <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/>
   <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)}/>
   
   {mode === "login" ? (
       <button onClick={handleLogin}>Login</button>
   ) : (
       <button onClick={handleSignup}>Sign Up</button>
   )}

   <p style={{marginTop: "1rem", cursor: "pointer", textDecoration: "underline"}} onClick={() => setMode(mode === "login" ? "signup" : "login")}>
       {mode === "login" ? "Need an account? Sign Up" : "Already have an account? Login"}
   </p>
  </div>
 );
}
