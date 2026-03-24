import {useEffect,useState} from "react";
import {useNavigate} from "react-router-dom";
export default function Alerts(){
 const [data,setData]=useState([]);
 const nav = useNavigate();
 const load = ()=>fetch('/api/alerts/public').then(r=>r.json()).then(setData);
 useEffect(load,[]);
 function remove(id){
  if(!confirm('Delete this alert?')) return;
  fetch(`/api/alerts/${id}`,{method:'DELETE'})
   .then(r=>{if(!r.ok) throw new Error();
    setData(d=>d.filter(x=>x.id!==id));
    alert('Alert deleted');
   }).catch(()=>alert('Delete failed'));
 }

 return (
  <div className="wrap">
   <div className="card">
    <h2>🚨 All Alerts</h2>
    <button onClick={()=>nav('/dashboard')} style={{width:'100%',marginBottom:12}}>+ Create New Alert</button>
   </div>
   {data.length===0 && <div className="card"><p style={{textAlign:'center',color:'#999'}}>No alerts yet. Create one to get started!</p></div>}
   {data.map(a=>{
    return (
     <div className="card" key={a.id}>
      <h3>{a.type}</h3>
      {a.photo && <img src={'/api/uploads/images/'+a.photo} style={{width:'100%',borderRadius:'8px'}} alt="Alert" onError={(e)=>{e.currentTarget.style.display='none'}}/>}
      <p><b>Location:</b> {a.location}</p>
      {a.name && <p><b>Name:</b> {a.name}</p>}
      {a.age && <p><b>Age:</b> {a.age}</p>}
      {a.parentPhone && <p><b>Parent Phone:</b> {a.parentPhone}</p>}
      {a.policePhone && <p><b>Police Phone:</b> {a.policePhone}</p>}
      <div style={{display:'flex',gap:8,marginTop:12}}>
       <button onClick={()=>nav(`/dashboard/${a.id}`)} style={{flex:1}}>Edit</button>
       <button onClick={()=>remove(a.id)} className="btn-secondary" style={{flex:1}}>Delete</button>
      </div>
     </div>
    );
   })}
  </div>
 );
}
