
import {useState,useEffect} from "react";
import {useNavigate,useParams} from "react-router-dom";
export default function Dashboard(){
 const nav=useNavigate();
 const params = useParams();
 const editId = params.id;
 const [type,setType]=useState("");
 const [location,setLocation]=useState("");
 const [d,setD]=useState({});
 const [selectedFile,setSelectedFile]=useState(null);
 const [previewUrl,setPreviewUrl]=useState(null);

 useEffect(()=>{
  if(editId){
    fetch(`/api/alerts/${editId}`).then(r=>{
      if(!r.ok) throw new Error('not found');
      return r.json();
    }).then(a=>{
      setType(a.type||"");
      setLocation(a.location||"");
      // Load individual fields instead of parsing JSON
      const details = {
        name: a.name || '',
        age: a.age || '',
        parentPhone: a.parentPhone || '',
        policePhone: a.policePhone || '',
        vehicleName: a.name || '',
        ownerPhone: a.parentPhone || '',
        crime: a.name || '',
        reason: a.name || '',
        photo: a.photo || ''
      };
      setD(details);
    }).catch(()=>alert('Alert not found'));
  }
 },[editId]);

 async function submit(){
  // If a new file was chosen, upload it first and set photo name
  let details = {...d};
  if(selectedFile){
    const fd = new FormData();
    fd.append('file', selectedFile);
    try{
      const upl = await fetch('/api/upload',{method:'POST',body:fd});
      if(!upl.ok){ alert('Image upload failed'); return; }
      const uploadedName = await upl.text();
      details.photo = uploadedName;
      setD(details);
      setSelectedFile(null);
      setPreviewUrl(null);
    }catch(e){ alert('Image upload failed'); return; }
  }
  // Validate required fields depending on type
  if(!type){ alert('Please select an alert type'); return; }
  if(!location || location.trim()===''){ alert('Please enter location'); return; }
  const missReq = ['name','age','parentPhone','policePhone'];
  const vehicleReq = ['vehicleName','ownerPhone','policePhone'];
  const crimeReq = ['crime','policePhone'];
  const trafficReq = ['reason','policePhone'];
  function missingKeys(req){
    return req.filter(k=>{
      const val = details[k];
      if(!val || String(val).trim()==='') return true;
      if(k.toLowerCase().includes('phone')){
        const digits = String(val).replace(/\D/g,'');
        return digits.length!==10;
      }
      return false;
    });
  }
  if(type==='Missing Person'){ const miss=missingKeys(missReq); if(miss.length){ alert('Please provide: '+miss.join(', ')); return; } }
  if(type==='Vehicle Missing'){ const miss=missingKeys(vehicleReq); if(miss.length){ alert('Please provide: '+miss.join(', ')); return; } }
  if(type==='Crime Alert'){ const miss=missingKeys(crimeReq); if(miss.length){ alert('Please provide: '+miss.join(', ')); return; } }
  if(type==='Traffic Alert'){ const miss=missingKeys(trafficReq); if(miss.length){ alert('Please provide: '+miss.join(', ')); return; } }
  
  // Build payload with individual fields for Missing Person alerts
  let payload = {type, location, status: 'ACTIVE'};
  if(type==='Missing Person'){
    payload = {...payload, name: details.name, age: details.age, parentPhone: details.parentPhone, policePhone: details.policePhone, photo: details.photo};
  }else if(type==='Vehicle Missing'){
    payload = {...payload, name: details.vehicleName, parentPhone: details.ownerPhone, policePhone: details.policePhone, photo: details.photo};
  }else if(type==='Crime Alert'){
    payload = {...payload, name: details.crime, policePhone: details.policePhone, photo: details.photo};
  }else if(type==='Traffic Alert'){
    payload = {...payload, name: details.reason, policePhone: details.policePhone, photo: details.photo};
  }
  if(editId){
    fetch(`/api/alerts/${editId}`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
      .then(r=>{if(!r.ok) throw new Error(); alert('Updated'); nav('/public');})
      .catch(()=>alert('Update failed'));
  }else{
    fetch('/api/alerts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
     .then(()=>{alert('Alert Created'); nav('/public');})
     .catch(()=>alert('Create failed'));
  }
 }

 return (
  <div className="wrap">
   <div className="card">
    <h2>{editId? '✏️ Edit Alert':'🚨 Create Alert'}</h2>
    <select value={type} onChange={e=>setType(e.target.value)}>
     <option value="">Select Type</option>
     <option>Missing Person</option>
     <option>Vehicle Missing</option>
     <option>Crime Alert</option>
     <option>Traffic Alert</option>
    </select>

    {type && <input placeholder="Location" value={location} onChange={e=>setLocation(e.target.value)}/>}

    {type==="Missing Person" && (<>
     <input placeholder="Name" value={d.name||''} onChange={e=>setD({...d,name:e.target.value})}/>
     <input placeholder="Age" maxLength={2} value={d.age||''} onChange={e=>setD({...d,age:e.target.value.replace(/\D/g,'').slice(0,2)})}/>
     <input type="file" onChange={e=>{const f=e.target.files[0]; if(f){ setSelectedFile(f); setPreviewUrl(URL.createObjectURL(f)); }}} title="Select photo to upload"/>
     {(previewUrl || d.photo) && (
       <div style={{marginTop:8}}>
         <img src={previewUrl ? previewUrl : ('/api/uploads/images/'+d.photo)} alt="preview" className="thumb" onError={(e)=>{e.currentTarget.style.display='none';}} />
       </div>
     )}
    <input type="tel" maxLength={10} placeholder="Parent Phone" value={d.parentPhone||''} onChange={e=>setD({...d,parentPhone:e.target.value.replace(/\D/g,'').slice(0,10)})}/>
    <input type="tel" maxLength={10} placeholder="Police Phone" value={d.policePhone||''} onChange={e=>setD({...d,policePhone:e.target.value.replace(/\D/g,'').slice(0,10)})}/>
    </>)}

    {type==="Vehicle Missing" && (<>
     <input placeholder="Vehicle Name" value={d.vehicleName||''} onChange={e=>setD({...d,vehicleName:e.target.value})}/>
    <input type="file" onChange={e=>{const f=e.target.files[0]; if(f){ setSelectedFile(f); setPreviewUrl(URL.createObjectURL(f)); }}} title="Select photo to upload"/>
    {(previewUrl || d.photo) && (
       <div style={{marginTop:8}}>
         <img src={previewUrl ? previewUrl : ('/api/uploads/images/'+d.photo)} alt="preview" className="thumb" onError={(e)=>{e.currentTarget.style.display='none';}} />
       </div>
     )}
    <input type="tel" maxLength={10} placeholder="Owner Phone" value={d.ownerPhone||''} onChange={e=>setD({...d,ownerPhone:e.target.value.replace(/\D/g,'').slice(0,10)})}/>
    <input type="tel" maxLength={10} placeholder="Police Phone" value={d.policePhone||''} onChange={e=>setD({...d,policePhone:e.target.value.replace(/\D/g,'').slice(0,10)})}/>
    </>)}

    {type==="Crime Alert" && (<>
     <input placeholder="Crime Name / What happened" value={d.crime||''} onChange={e=>setD({...d,crime:e.target.value})}/>
    <input type="file" onChange={e=>{const f=e.target.files[0]; if(f){ setSelectedFile(f); setPreviewUrl(URL.createObjectURL(f)); }}} title="Select photo to upload"/>
    {(previewUrl || d.photo) && (
       <div style={{marginTop:8}}>
         <img src={previewUrl ? previewUrl : ('/api/uploads/images/'+d.photo)} alt="preview" className="thumb" onError={(e)=>{e.currentTarget.style.display='none';}} />
       </div>
     )}
    <input type="tel" maxLength={10} placeholder="Police Phone" value={d.policePhone||''} onChange={e=>setD({...d,policePhone:e.target.value.replace(/\D/g,'').slice(0,10)})}/>
    </>)}

    {type==="Traffic Alert" && (<>
     <input placeholder="Reason" value={d.reason||''} onChange={e=>setD({...d,reason:e.target.value})}/>
    <input type="file" onChange={e=>{const f=e.target.files[0]; if(f){ setSelectedFile(f); setPreviewUrl(URL.createObjectURL(f)); }}} title="Select photo to upload"/>
    {(previewUrl || d.photo) && (
       <div style={{marginTop:8}}>
         <img src={previewUrl ? previewUrl : ('/api/uploads/images/'+d.photo)} alt="preview" className="thumb" onError={(e)=>{e.currentTarget.style.display='none';}} />
       </div>
     )}
    <input type="tel" maxLength={10} placeholder="Police Phone" value={d.policePhone||''} onChange={e=>setD({...d,policePhone:e.target.value.replace(/\D/g,'').slice(0,10)})}/>
    </>)}

    <div style={{display:'flex',gap:8,marginTop:12}}>
     <button onClick={submit} className="btn-rect" style={{flex:1, backgroundColor: 'red', color: 'white'}}>{editId? 'Update':'Create'}</button>
     <button onClick={()=>nav('/public')} className="btn-rect btn-secondary" style={{flex:1}}>View Alert</button>
    </div>
   </div>
  </div>
 );
}
