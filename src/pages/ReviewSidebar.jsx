import React, { useContext, useState } from 'react';
import { Form, Image } from 'react-bootstrap';
import { SelectedUserContext, UserMediaContext } from '../main/Context.jsx';
import { FaStar } from "react-icons/fa";

function ReviewSidebar(props) {
    const [selectedUser, setSelectedUser] = useContext(SelectedUserContext);
    const [usermedia] = useContext(UserMediaContext);
    const [averageStarRating] = useState(3); //change to context later 
    function changeUser(e) {
        setSelectedUser(e.target.value);
    }

    return (
        <div id="sidebar">

            {/* USER SELECTION */}
            <Form.Group style={{ margin: "1rem", width: "13rem" }}>
                <Form.Label>Select User</Form.Label>

                <Form.Select
                    value={selectedUser}
                    onChange={changeUser}
                >
                    {usermedia.map(user => (
                        <option key={user.user} value={user.user}>
                            {user.user}
                        </option>
                    ))}
                </Form.Select>
            </Form.Group>

            <div>
                        <h2>{props.selectedMedia.name}</h2>
                        <div className='type-genre-tags-container'>
                        <p className='type-genre-tags'>{props.selectedMedia.genre}</p>
                        <p className='type-genre-tags'>{props.selectedMedia.type.toLowerCase()}</p>
                        </div>
                        <Image
                            src={props.selectedMedia.image}
                            alt="there is no image to display" 
                            fluid
                        />
                             {/*[1,2,3,4,5].map((star) => (
                                                <FaStar
                                                    key={star}
                                                    size={35}
                                                    color={star <= (0 || averageStarRating) ? "#bf5f1c" : "#e4e5e9"}
                                                    />
                                            ))*/}
                        <p>{props.selectedMedia.description}</p>

                    </div>
            
        </div>
    );
}

export default ReviewSidebar;