import React, { useEffect, useState } from 'react'
import styles from "./Cards.module.css"
import SearchIcon from '@mui/icons-material/Search';
import axios from 'axios';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Container, Row, Col } from "react-bootstrap";
import { Link } from 'react-router-dom';
// import SearchIcon from '@mui/icons-material/Search';
const Cards = () => {


    const [cardData,setCardData]=useState([])
useEffect(()=>{
    apiCall()
},[])
    const apiCall=async ()=>{
            try {
                const response=await axios.get("https://fakestoreapi.com/products")
                console.log(response.data)
                setCardData(response.data)
            } catch (error) {
                
            }
    }


const [input, setinput] = useState("")
const getValue=(e)=>{

    console.log(e.target.value)
    setinput(e.target.value)
}

const filterCardData=cardData.filter((ele)=>{
    return ele.title.toLowerCase().includes(input)
})
  return (
    <>

    <div className={styles.searchBar}>
        <input type="text" placeholder='Search Items Here...'  onChange={getValue}/>
        {/* <button onClick={getValue}>shodhoi</button> */}
       <SearchIcon fontSize='large'/> 
    </div>

    <h1 className={styles.heading}>ALL PRODUCTS</h1>

   <Container className="mt-4">
      <Row className="g-4"> {/* g-4 = gap between cols */}
        {filterCardData.map((ele, index) => (
          <Col key={ele.id} xs={12} sm={6} md={4} lg={3}> 
            {/* 
              xs=12 → mobile: full width
              sm=6 → small screen: 2 per row
              md=4 → medium screen: 3 per row
              lg=3 → large screen: 4 per row
            */}
            <Card className={`h-100 ${styles.scaleUpCenter} ${styles.cardCustom}`}>
              <Card.Img variant="top" src={ele.image} className={styles.img} />
              <Card.Body>
                <Card.Title>{ele.title}</Card.Title>
                <Card.Text>{ele.category}</Card.Text>
                <Card.Text>RS : {ele.price} $</Card.Text>
                <Link to={`/allProducts/${ele.id}`}><Button variant="primary">Check Product </Button></Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>

       
    </>
  )
}

export default Cards