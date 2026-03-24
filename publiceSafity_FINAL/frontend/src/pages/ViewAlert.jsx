import {useEffect,useState} from "react";
import {useParams,useNavigate} from "react-router-dom";
export default function ViewAlert(){
  const {id} = useParams();
  const nav = useNavigate();
  const [a, setA] = useState(null);
  useEffect(()=>{
    if(!id) return;
    fetch(`/api/alerts/${id}`).then(r=>{ if(!r.ok) throw new Error('not found'); return r.json(); }).then(setA).catch(()=>alert('Alert not found'));
  },[id]);
  if(!a) return (<div className="wrap"><div className="card">Loading...</div></div>);
  return (
    <div className="wrap">
      <div className="card">
        <h2>{a.type} — Details</h2>
        {a.photo && (
          <div style={{textAlign:'center'}}>
            <img src={'/api/uploads/images/'+a.photo} alt="photo" style={{maxWidth:'100%',height:'auto',borderRadius:6,marginBottom:12}} onError={(e)=>{e.currentTarget.style.display='none';}} />
          </div>
        )}
        <p><b>Location:</b> {a.location}</p>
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
          <button onClick={()=>nav('/public')} className="btn-rect">Back</button>
          <button onClick={()=>nav(`/dashboard/${a.id}`)} className="btn-rect">Edit</button>
        </div>
      </div>
    </div>
  );
}
