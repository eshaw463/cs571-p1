import { useContext, useEffect, useRef, useState } from 'react';
import { Card, Button, Container, Row, Col, Form } from 'react-bootstrap';
import { FaStar } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import MediaItemAdd from './MediaItemAdd.jsx';
import {
    MediaContext,
    UserMediaContext,
    SelectedUserContext
} from "../main/Context.jsx";

function AddReview(){
    const navgigate = useNavigate();
    const [title, setTitle] = useState();
    const [body, setBody] = useState(); 
    const [starRating, setStarRating] = useState();
    const [selectedUser, setSelectedUser] = useState(); 

    return(
        <>
        <Button className='sidebar-button' onClick={() => navigate('/')}>Home</Button>
        <div>
            <h1>Create Review</h1>
            <Form>
                <Form.Label>Title</Form.Label>
                <Form.Control></Form.Control>
                <Form.Text></Form.Text>
            </Form>
        </div>
        
        </>
    )

}

export default AddReview;