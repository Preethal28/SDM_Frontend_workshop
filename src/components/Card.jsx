
import React from 'react'
import axios from "axios"

export default function Card({ img, name, price, pid }) {

    const styles = {
        card: {
            width: "230px",
            backgroundColor: "#ffffff",
            borderRadius: "14px",
            overflow: "hidden",
            boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
            border: "1px solid #e5e7eb",
            fontFamily: "Arial, sans-serif",
            transition: "0.3s ease"
        },

        imageContainer: {
            width: "100%",
            height: "190px",
            backgroundColor: "#f1f5f9",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "10px",
            boxSizing: "border-box"
        },

        image: {
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain"
        },

        content: {
            padding: "18px"
        },

        name: {
            fontSize: "18px",
            fontWeight: "600",
            color: "#1e293b",
            margin: "0 0 10px",
            textTransform: "capitalize"
        },

        price: {
            fontSize: "20px",
            fontWeight: "700",
            color: "#4f46e5",
            margin: "0 0 18px"
        },

        button: {
            width: "100%",
            padding: "11px",
            backgroundColor: "#ef4444",
            color: "#ffffff",
            border: "none",
            borderRadius: "7px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: "pointer"
        }
    }

    const handleDelete = async (iid) => {
        try {
            const del = await axios.delete(
                `http://localhost:5000/api/del/${iid}`
            )
            console.log(del)
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div style={styles.card}>

            <div style={styles.imageContainer}>
                <img
                    src={img}
                    alt={name}
                    style={styles.image}
                />
            </div>

            <div style={styles.content}>

                <h2 style={styles.name}>
                    {name}
                </h2>

                <p style={styles.price}>
                    ₹ {price}
                </p>

                <button
                    style={styles.button}
                    onClick={() => handleDelete(pid)}
                >
                    Delete Product
                </button>

            </div>

        </div>
    )
}


