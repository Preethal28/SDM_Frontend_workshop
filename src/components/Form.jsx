
import React, { useEffect, useState } from 'react'
import Card from './Card'
import axios from "axios"

export default function Form() {

    const [data, setData] = useState({
        pname: '',
        pprice: 0,
        pimage: ""
    })

    const [product, setproduct] = useState([])

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const handleSubmit = async () => {
        try {
            const res = await axios.post(
                "http://localhost:5000/api/add", data
            )
            console.log(res)
            alert("Data added")
        } catch (error) {
            console.log(error)
            alert(error)
        }
    }

    const fetch = async () => {
        try {
            const res = await axios.get(
                "http://localhost:5000/api/get"
            )
            setproduct(res.data.data)
            console.log(res)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetch()
    }, [product.length])

    const styles = {
        page: {
            minHeight: "100vh",
            background: "#f4f6fb",
            padding: "50px 20px",
            fontFamily: "Arial, sans-serif",
            boxSizing: "border-box"
        },
        container: {
            maxWidth: "1000px",
            margin: "auto"
        },
        heading: {
            textAlign: "center",
            color: "#1e293b",
            fontSize: "32px",
            fontWeight: "700",
            marginBottom: "8px"
        },
        subtitle: {
            textAlign: "center",
            color: "#64748b",
            fontSize: "15px",
            marginBottom: "35px"
        },
        formCard: {
            maxWidth: "550px",
            margin: "0 auto 45px",
            background: "#ffffff",
            padding: "30px",
            borderRadius: "14px",
            boxShadow: "0 8px 30px rgba(0,0,0,0.06)",
            boxSizing: "border-box"
        },
        label: {
            display: "block",
            fontSize: "14px",
            fontWeight: "600",
            color: "#334155",
            marginBottom: "8px"
        },
        input: {
            width: "100%",
            padding: "13px 14px",
            border: "1px solid #dbe1ea",
            borderRadius: "8px",
            outline: "none",
            fontSize: "14px",
            marginBottom: "20px",
            boxSizing: "border-box",
            background: "#fff"
        },
        button: {
            width: "100%",
            padding: "14px",
            background: "#4f46e5",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "15px",
            fontWeight: "600",
            cursor: "pointer",
            marginTop: "5px"
        },
        sectionTitle: {
            color: "#1e293b",
            fontSize: "23px",
            fontWeight: "700",
            marginBottom: "20px"
        },
        productGrid: {
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
            padding: "10px 0"
        }
    }

    return (
        <div style={styles.page}>
            <div style={styles.container}>

                <h1 style={styles.heading}>
                    Product Management
                </h1>

                <p style={styles.subtitle}>
                    Add and manage your products in one place.
                </p>

                <div style={styles.formCard}>

                    <h2 style={{
                        color: "#1e293b",
                        fontSize: "21px",
                        marginBottom: "25px"
                    }}>
                        Add New Product
                    </h2>

                    <label style={styles.label}>
                        Product Image URL
                    </label>

                    <input
                        type="text"
                        placeholder="Enter product image URL"
                        name="pimage"
                        onChange={handleChange}
                        value={data.pimage}
                        style={styles.input}
                    />

                    <label style={styles.label}>
                        Product Name
                    </label>

                    <input
                        type="text"
                        placeholder="Enter product name"
                        name="pname"
                        onChange={handleChange}
                        value={data.pname}
                        style={styles.input}
                    />

                    <label style={styles.label}>
                        Product Price
                    </label>

                    <input
                        type="number"
                        placeholder="Enter product price"
                        name="pprice"
                        onChange={handleChange}
                        value={data.pprice}
                        style={styles.input}
                    />

                    <button
                        onClick={handleSubmit}
                        style={styles.button}
                    >
                        + Add Product
                    </button>

                </div>

                <h2 style={styles.sectionTitle}>
                    Your Products
                </h2>

                <div style={styles.productGrid}>
                    {
                        product.map((prod, idd) => (
                            <Card
                                key={idd}
                                image={prod.pimage}
                                name={prod.pname}
                                price={prod.pprice}
                                pid={prod._id}
                            />
                        ))
                    }
                </div>

            </div>
        </div>
    )
}
