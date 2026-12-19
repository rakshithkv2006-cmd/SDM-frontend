
import React, { useEffect, useState } from 'react'
import Rakshith from './Rakshith'
import axios from "axios"

export default function Form() {

  const [data, setDate] = useState({
    pname: '',
    pprice: 0,
    pimage: ''
  })

  const [product, setproduct] = useState([])

  const handleChange = (e) => {
    setDate({ ...data, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/add", data
      )

      console.log(res)
      alert("Data added successfully")

      setDate({
        pname: '',
        pprice: 0,
        pimage: ''
      })

      fetchdata()

    } catch (error) {
      console.log(error)
      alert(error)
    }
  }

  const fetchdata = async () => {
    try {
      const dt = await axios.get("http://localhost:5000/api/ret")
      setproduct(dt.data.data)
      console.log(dt)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchdata()
  }, [])

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #e0e7ff, #fce7f3)',
      padding: '40px 20px',
      fontFamily: 'Arial, sans-serif'
    }}>

      <div style={{
        maxWidth: '500px',
        margin: 'auto',
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '15px',
        boxShadow: '0 8px 25px rgba(0,0,0,0.12)'
      }}>

        <h2 style={{
          textAlign: 'center',
          color: '#4338ca',
          marginBottom: '25px'
        }}>
          Add New Product
        </h2>

        <label style={labelStyle}>Product Name</label>
        <input
          style={inputStyle}
          type='text'
          placeholder='Enter product name'
          name='pname'
          onChange={handleChange}
          value={data.pname}
        />

        <label style={labelStyle}>Product Image</label>
        <input
          style={inputStyle}
          type='text'
          placeholder='Enter image URL'
          name='pimage'
          onChange={handleChange}
          value={data.pimage}
        />

        <label style={labelStyle}>Product Price</label>
        <input
          style={inputStyle}
          type='number'
          placeholder='Enter price'
          name='pprice'
          onChange={handleChange}
          value={data.pprice}
        />

        <button
          onClick={handleSubmit}
          style={{
            width: '100%',
            padding: '13px',
            background: 'linear-gradient(90deg, #4f46e5, #9333ea)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            marginTop: '15px'
          }}
        >
          + Add Product
        </button>

      </div>

      <h2 style={{
        textAlign: 'center',
        marginTop: '40px',
        color: '#312e81'
      }}>
        Our Products
      </h2>

      <div style={{
        display: 'flex',
        gap: '20px',
        flexWrap: 'wrap',
        justifyContent: 'center',
        marginTop: '25px'
      }}>

        {product.map((prod, idx) => (
          <div
            key={prod._id}
            style={{
              backgroundColor: 'white',
              padding: '15px',
              borderRadius: '12px',
              boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
              transition: '0.3s'
            }}
          >
            <Rakshith
              image={prod.pimage}
              name={prod.pname}
              price={prod.pprice}
              pid={prod._id}
            />
          </div>
        ))}

      </div>

    </div>
  )
}

const labelStyle = {
  display: 'block',
  marginBottom: '8px',
  marginTop: '15px',
  fontWeight: 'bold',
  color: '#374151'
}

const inputStyle = {
  width: '100%',
  padding: '12px',
  border: '1px solid #d1d5db',
  borderRadius: '8px',
  fontSize: '15px',
  outline: 'none',
  boxSizing: 'border-box',
  backgroundColor: '#f9fafb'
}
