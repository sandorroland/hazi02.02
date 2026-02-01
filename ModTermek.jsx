import { useEffect, useState } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"

export const ModTermek = () => {
    const { termekId } = useParams()
    const [termek, setTermek] = useState(null)
    const navigate = useNavigate()

    useEffect(() => {
        fetch(`https://localhost:7242/api/Products/${termekId}`)
            .then(res => res.json())
            .then(data => setTermek(data))
    }
    , [termekId])

    const handleSubmit = (e) => {
        e.preventDefault()
        const formData = new FormData(e.target)
        const updatedTermek = {
            id: parseInt(termekId),
            name: formData.get('name'),
            price: parseFloat(formData.get('price')),
            cartItems: []
        }
        fetch(`https://localhost:7242/api/Products/${termekId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedTermek)
        })
        .then(res => {
            if (res.ok) {
                navigate(`/termekek/${termekId}`)
            } else {
                alert('Hiba történt a termék módosítása során.')
            }
        })
    }

    if (!termek) {
        return <div>Betöltés...</div>
    }
    return (
        <div>
            <h2>Termék módosítása</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Név:</label>
                    <input type="text" name="name" defaultValue={termek.name} required />
                </div>
                <div>
                    <label>Ár:</label>
                    <input type="number" name="price" defaultValue={termek.price} required />
                </div>
                <button type="submit">Mentés</button>
            </form>
            <Link to={`/termekek/${termekId}`}>Mégse</Link>
        </div>
    )
}