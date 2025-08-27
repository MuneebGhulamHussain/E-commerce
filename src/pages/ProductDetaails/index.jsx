import React, { useEffect, useState } from 'react'
// import { Navbar } from 'react-bootstrap'
import Navbar from "/src/component/Navbar.jsx"
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import styles from "./index.module.css"

const ProductDetails = () => {

    const param=useParams()
    // console.log(param)
    
    useEffect(()=>{
        fetchSinglePageApi()
    })


    const [first, setfirst] = useState("")



    const fetchSinglePageApi=async()=>{
        try {
            const response=await axios.get(`https://fakestoreapi.com/products/${param.id}`)
            setfirst({...response.data})
            console.log(response.data)
        } catch (error) {
            console.log(error.message)
        }
    }

  return (
    <>
        <Navbar/>
           <Card   className={styles.customCard}  >
      <Card.Img variant="top" src={first.image} />
      <Card.Body>
        <Card.Title>{first.title}</Card.Title>
        <Card.Text>  {first.category}</Card.Text>
        <Card.Text>    RS : {first.price} $</Card.Text>
        

        <Link to={"/allProducts"} ><Button    variant="primary"> <ArrowBackIcon/> BACK</Button></Link>
      </Card.Body>
    </Card>
    </>
  )
}

export default ProductDetails