import React from 'react';
import { useState, useEffect } from 'react';
import { Card, Button, Container, Row, Col, Image } from 'react-bootstrap';
import RemoveButton from './RemoveButton';
import { useNavigate } from 'react-router-dom';

function MediaItem(props) {
    const navigate = useNavigate();

    const remove = (id) => {
        props.remove(id);
    }

    return <Card style={{backgroundColor: "rgba(0, 0, 0, 0)",
        color: "#ffffff", border: '0.1rem solid #623c7a',
        borderRadius: "0.75rem", padding: '10px', margin: '5px'}}>
        <div style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "#0a0512",
            backgroundImage: "repeating-linear-gradient(0deg, #fff 0 0.05rem, transparent 0.05rem 0.5rem)",
            opacity: ".3",
            border: '0rem solid #623c7a', borderRadius: "0.75rem",
            padding: '0rem', margin: '0rem',
            pointerEvents: "none"}}
        ></div>
        <p>{props.name ? props.name : "N/A"}</p>
        <Image src={props.image} alt="there is no image to display" fluid />
        <p>{props.description ? props.description : "No item description"}</p>
        <RemoveButton id={props.id} remove={remove}></RemoveButton>
        <p>{props.star ? props.star + "★": "not yet reviewed"}</p>
        {
            !props.star ? props.isLoggedIn && 
            <Button style={{backgroundColor: '#bf5f1c', border: 'none'}} 
                onClick={() => {
                    navigate('/add-review', {state: {media: {
                        name: props.name,
                        id: props.id,
                        image: props.image,
                        description: props.description,
                        type: props.type,
                        genre: props.genre
                    }}}) 
                        console.log("Clicked!");
                        console.log("Selected media:", props);
                }
            }>Create Review</Button> :
            <Button style={{backgroundColor: '#bf5f1c', border: 'none'}} 
                onClick={() => {
                    navigate('/see-review', {state: {media: {
                        name: props.name,
                        id: props.id,
                        image: props.image,
                        description: props.description,
                        type: props.type,
                        genre: props.genre,
                        star: props.star,
                        reviewTitle: props.reviewTitle,
                        reviewContent: props.reviewContent
                    }}}) 
                        // console.log("Clicked!");
                        console.log("Selected media:", props);
                }
            }>See Review</Button>
        }
    </Card>;
}

export default MediaItem;
