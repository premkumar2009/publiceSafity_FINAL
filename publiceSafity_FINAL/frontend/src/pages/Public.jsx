
import {useEffect,useState} from "react";
import {useNavigate} from "react-router-dom";
export default function Public(){
 const [data,setData]=useState([]);
 const nav = useNavigate();
 const load = ()=>fetch('/api/alerts/public').then(r=>r.json()).then(setData);
 useEffect(load,[]);
 function remove(id){
    if(!confirm('Delete this alert?')) return;
    fetch(`/api/alerts/${id}`,{method:'DELETE'})
     .then(r=>{if(!r.ok) throw new Error();
         // refresh list
         setData(d=>d.filter(x=>x.id!==id));
     }).catch(()=>alert('Delete failed'));
 }

 return (
    <div className="wrap">
     {data.map((a, idx)=>{
        return (
         <div className="card" key={a.id}>
            <h3>{idx+1}. {a.type}</h3>
             <div className="card-row">
                {a.photo ? (
                   <img className="thumb" src={'/api/uploads/images/'+a.photo} alt="thumb" onError={(e)=>{e.currentTarget.style.display='none';}}/>
                ) : (
                   <img className="thumb" src={'/placeholder.svg'} alt="placeholder"/>
                )}
                <div className="details">
                   <p><b>Location:</b> {a.location}</p>
         {/* Show additional fields based on type */}
         {a.type==='Missing Person' && (
            <>
               {a.name && <p><b>Name:</b> {a.name}</p>}
               {a.age && <p><b>Age:</b> {a.age}</p>}
               {a.parentPhone && <p><b>Parent Phone:</b> {a.parentPhone}</p>}
               {a.policePhone && <p><b>Police Phone:</b> {a.policePhone}</p>}
            </>
         )}
         {a.type==='Vehicle Missing' && (
            <>
               {a.name && <p><b>Vehicle:</b> {a.name}</p>}
               {a.parentPhone && <p><b>Owner Phone:</b> {a.parentPhone}</p>}
               {a.policePhone && <p><b>Police Phone:</b> {a.policePhone}</p>}
            </>
         )}
         {a.type==='Crime Alert' && (
            <>
               {a.name && <p><b>Details:</b> {a.name}</p>}
               {a.policePhone && <p><b>Police Phone:</b> {a.policePhone}</p>}
            </>
         )}
         {a.type==='Traffic Alert' && (
            <>
               {a.name && <p><b>Reason:</b> {a.name}</p>}
               {a.policePhone && <p><b>Police Phone:</b> {a.policePhone}</p>}
            </>
         )}
            <div style={{display:'flex',gap:8,marginTop:12}}>
             <button onClick={()=>nav(`/public/${a.id}`)} className="btn-rect" style={{flex:1, backgroundColor: 'orange', color: 'white', border: 'none'}}>View</button>
             <button onClick={()=>nav(`/dashboard/${a.id}`)} className="btn-rect" style={{flex:1, backgroundColor: 'white', color: 'black', border: '1px solid #ccc'}}>Edit</button>
             <button onClick={()=>remove(a.id)} className="btn-rect" style={{flex:1, backgroundColor: 'green', color: 'white', border: 'none'}}>Delete</button>
            </div>
           </div>
         </div>
         </div>
        );
     })}
    </div>
 );
}
