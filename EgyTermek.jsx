import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import '../App.css'

const ListaKomponens = ({ elem, onDelete }) => (

  <div>
     <div className="card" style={{width:"400px"}} >
  <div className="card-body">
    <h4 className="card-title">Név: {elem.name}<br />
    Ár: {elem.price}<br />
    <Link to={"/"}><i className="bi bi-backspace">Vissza</i></Link>
    <Link to={"/modtermek/" + elem.id }><i className="bi bi-pencil-square m-3">Módosít</i></Link>
    <span onClick={onDelete} style={{cursor: 'pointer'}}><i className="bi bi-trash m-3" style={{color: '#dc3545'}}>Törlés</i></span>
    </h4>
  </div>
</div>
      
    
    </div>
);
export const EgyTermek=()=> {
  const [adat, setAdat] = useState([]);
  const { termekId } = useParams();
  const navigate = useNavigate();
  
  useEffect(() => {
    fetch('https://localhost:7242/api/Products/' + termekId)
    .then((res) => (res.ok? res.json() : []))
    .then((tartalom) => setAdat(tartalom));
  }, [termekId])

  const handleDelete = () => {
    if (confirm('Biztosan törölni szeretnéd ezt a terméket?')) {
      fetch(`https://localhost:7242/api/Products/${termekId}`, {
        method: 'DELETE'
      })
      .then(res => {
        if (res.ok) {
          navigate('/')
        } else {
          alert('Hiba történt a termék törlése során.')
        }
      })
    }
  }

  return (
    
      <div className="row m-5 p-5 border">
        <ListaKomponens elem={adat} onDelete={handleDelete} />
      </div>
  )
}