import React, { useContext } from 'react';
import { Form, Image } from 'react-bootstrap';
import { SelectedUserContext, UserMediaContext } from '../main/Context.jsx';

function ReviewSidebar(props) {
    const [selectedUser, setSelectedUser] = useContext(SelectedUserContext);
    const [usermedia] = useContext(UserMediaContext);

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
                        <Image
                            src={props.selectedMedia.image}
                            alt="there is no image to display" 
                            fluid
                        />
                        <p>{props.selectedMedia.description}</p>
                        <p>{props.selectedMedia.genre}</p>
                        <p>{props.selectedMedia.type}</p>
                    </div>
            
        </div>
    );
}

export default ReviewSidebar;