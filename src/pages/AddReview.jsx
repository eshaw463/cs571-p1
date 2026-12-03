import { FaStar } from "react-icons/fa";
import React from 'react';
import { useContext, useEffect, useState } from 'react';
import { Card, Button, Container, Row, Col, Form, Image } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import ReviewSidebar from "./ReviewSidebar.jsx";
import {
    MediaContext,
    UserMediaContext,
    SelectedUserContext
} from "../main/Context.jsx";
import Layout from "../main/Layout.jsx";

//TODO
// Add a way to save the data from each review to the specific user profiles (create review button would change to edit review after one is created)
// Create an average rating that displays the average rating across all users
// Give user a notification that review has been properly submitted 
// Create a way to look at reviews submitted by other users (if time allows)

function AddReview(){
    const location = useLocation();
    const selectedMedia = location.state?.media;
    console.log("Transported media:", selectedMedia)
    const navigate = useNavigate();


    const [title, setTitle] = useState();
    const [body, setBody] = useState(); 

    const [starRating, setStarRating] = useState(0);
    const [titleRating, setTitleRating] = useState();
    const [contentRating, setContentRating] = useState();

    const [hover, setHover] = useState(0);

    const [media, setMedia] = useContext(MediaContext);
    const [usermedia, setUsermedia] = useContext(UserMediaContext);
    const [selectedUser] = useContext(SelectedUserContext);

    const [filterText, setFilterText] = useState("");
    const [mediaType, setMediaType] = useState("");
    const [genre, setGenre] = useState("");



    const GenresByType = {
        "game": ["action", "adventure", "rpg", "fps", "mmo"],
        "music": ["pop", "rock", "hip-hop", "indie", "metal", "r&b"],
        "movie": ["action", "comedy", "drama", "horror", "sci-fi", "romance"],            
    };


    const filteredMedia = media.filter(m =>
        (
            m.name?.toLowerCase().includes(filterText.toLowerCase().trim()) ||
            m.description?.toLowerCase().includes(filterText.toLowerCase().trim()) 
        ) && 
        (
         !mediaType || m.type?.toLowerCase().includes(mediaType.toLowerCase().trim())
        ) && 
        (
        ! genre || m.genre?.toLowerCase().includes(genre.toLowerCase().trim()) 
        )     
    );

    function searchReset() {
        setFilterText("");
        setGenre("");
        setMediaType("")
    }

    //handles a type change
    function typeChangeHandler(newType){
        setMediaType(newType)
        setGenre("")
    }

    return(
        <>
        <div className="review-sidebar">
        {selectedMedia && (
            <ReviewSidebar selectedMedia={selectedMedia}/>
        )
        } </div>

        <div className="review-content">


            <h1>Create Review</h1>
            <Form style={{display: 'flex', flexDirection: 'column', gap: 10}}>
                <Form.Label> Title</Form.Label>
                <Form.Control onChange={(e) => setTitleRating(e.target.value)}></Form.Control>
                <Form.Label>Express your thoughts on {selectedMedia.name}!</Form.Label>
                <Form.Control as="textarea" onChange={(e) => setContentRating(e.target.value)}></Form.Control>
                <div className="star-rating">
                    {[1,2,3,4,5].map((star) => (
                        <FaStar
                            key={star}
                            size={60}
                            color={star <= (hover || starRating) ? "#bf5f1c" : "#e4e5e9"}
                            onClick={()=> setStarRating(star)}
                            onMouseEnter={() => setHover(star)}
                            onMouseLeave={() => setHover(0)}
                            style={{cursor: "pointer"}}
                            />
                    ))}
                </div>
            </Form>

            <Button
                type="submit" // need to send the star rating & review text to usermedia here
                onClick={() => {

                   const updatedUserMedia = usermedia.map((userObj) => {
            if (userObj.user !== selectedUser) {
                return userObj;
            }

            const itemExists = userObj.list.some((item) => item.id === selectedMedia.id);

            const updatedList = itemExists
                ? userObj.list.map((item) =>
                      item.id === selectedMedia.id
                          ? {
                                ...item,
                                star: starRating,
                                reviewTitle: titleRating,
                                reviewContent: contentRating,
                            }
                          : item
                  )
                : [
                      ...userObj.list,
                      {
                          ...selectedMedia,
                          star: starRating,
                          reviewTitle: titleRating,
                          reviewContent: contentRating,
                      },
                  ];

            return {
                ...userObj,
                list: updatedList,
            };
        });

        setUsermedia(updatedUserMedia);

        setTimeout(() => {
            navigate("/");
        }, 400);
          
                }}
                style={{
                margin: 5,               
                backgroundColor: "#bf5f1c",
                borderWidth: 0
                }}>
                Submit
            </Button>   
            <Button
                type="button"
                onClick={() => {
                    navigate("/")                
                }}
                style={{
                margin: 5,               
                backgroundColor: "#623c7a",
                borderWidth: 0
                }}>
                Cancel
            </Button>              
        </div>
        
        </>
    )

}

export default AddReview;