import React, { useContext, useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { SelectedUserContext, UserMediaContext } from '../main/Context.jsx';

function Sidebar(props) {
    const navigate = useNavigate();

    const GenresByType = {
        "game": ["action", "adventure", "rpg", "fps", "mmo"],
        "music": ["pop", "rock", "hip-hop", "indie", "metal", "r&b"],
        "movie": ["action", "comedy", "drama", "horror", "sci-fi", "romance"]
    };

    const [selectedUser, setSelectedUser] = useContext(SelectedUserContext);
    const [usermedia] = useContext(UserMediaContext);

    function changeUser(e) {
        setSelectedUser(e.target.value);
    }

    function filterGames() {
        props.filterType("game")
        console.log("Filtering games");
    }

    function filterMusic() {
        props.filterType("music")
        console.log("Filtering music");
    }

    function filterMovies() {
        props.filterType("movie")
        console.log("Filtering movies");
    }

    function filterTags(genre){
        props.tagFilter(props.genre === genre ? "" : genre);
        console.log("Filtering genre: " + genre);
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

            {/* ADD MEDIA BUTTON */}
            <Button
                id="add-media-button"
                onClick={() => navigate('/add-media')}
                style={{
                    margin: "1rem",
                    width: "13rem",
                    height: "13rem"
                }}
            >
                +
            </Button>

            <hr style={{borderWidth: "1rem", borderColor: "#623c7a"}} />
            <h3>Filters</h3>

            <h4>Media Type</h4>
            {/* SMALLER SIDEBAR BUTTONS */}
            <Button
                className="sidebar-button"
                onClick={filterGames}
                style={{ margin: "0.2rem 1rem" }}
            >
                Games
            </Button>

            <Button
                className="sidebar-button"
                onClick={filterMusic}
                style={{ margin: "0.2rem 1rem" }}
            >
                Music
            </Button>

            <Button
                className="sidebar-button"
                onClick={filterMovies}
                style={{ margin: "0.2rem 1rem" }}
            >
                Movies
            </Button>

            { 
                props.type && <h4 style={{padding: 10}}>Genre Tags</h4>
            }
             {
                console.log("SIDEBAR TYPE:", props.type)
             }
             {
                console.log("GENRE KEYS:", Object.keys(GenresByType))

             }

             {

                console.log("MATCHING GENRES:", GenresByType[props.type?.toLowerCase()])
             }
             {/*Display Tags */}     
                
             <div className='sidebar-tags-container'>
            {
                
                (
                    GenresByType[props.type.toLowerCase()] || []).map(tag => (
                    <Button className="sidebar-tags" key={tag} onClick={() => filterTags(tag)}>
                        {tag}
                        </Button>
                )                
            )
            }
        </div>
        </div>
    );
}

export default Sidebar;