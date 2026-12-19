
import React from 'react'
import axios from 'axios'

export default function Rakshith({ image, name, price, pid }) {

  const stl = {
    backgroundColor: 'white',
    color: '#1f2937',
    minHeight: '420px',
    width: '280px',
    border: 'none',
    borderRadius: '15px',
    overflow: 'hidden',
    boxShadow: '0 5px 20px rgba(0,0,0,0.12)',
    textAlign: 'center',
    paddingBottom: '20px',
    transition: '0.3s'
  }

  const handaleDelete = async (idd) => {
    try {
      const del = await axios.delete(
        `http://localhost:5000/api/delet/${idd}`
      )
      console.log(del)
      alert('Product deleted successfully')
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div style={stl}>

      <img
        src={image}
        alt={name}
        style={{
          height: '230px',
          width: '100%',
          objectFit: 'cover',
          backgroundColor: '#f3f4f6'
        }}
      />

      <div style={{ padding: '15px' }}>

        <h2 style={{
          fontSize: '22px',
          color: '#312e81',
          margin: '10px 0'
        }}>
          {name}
        </h2>

        <h3 style={{
          fontSize: '20px',
          color: '#059669',
          margin: '12px 0',
          fontWeight: 'bold'
        }}>
          ₹ {price}
        </h3>

        <button
          onClick={() => handaleDelete(pid)}
          style={{
            background: 'linear-gradient(90deg, #ef4444, #dc2626)',
            color: 'white',
            border: 'none',
            padding: '12px 30px',
            borderRadius: '8px',
            fontSize: '15px',
            fontWeight: 'bold',
            cursor: 'pointer',
            marginTop: '10px',
            boxShadow: '0 3px 8px rgba(239,68,68,0.3)'
          }}
        >
          🗑 Delete Product
        </button>

      </div>

    </div>
  )
}
