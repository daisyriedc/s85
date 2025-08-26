import { useState, useContext} from 'react';
import { Table, Button, Modal, Form } from 'react-bootstrap';
import Swal from 'sweetalert2';
import { Navigate, useNavigate } from 'react-router-dom';
import UserContext from '../UserContext';

import { Link } from 'react-router-dom';

export default function AddMovie() {

    const {user} = useContext(UserContext);

    const navigate = useNavigate();

	const [name, setName] = useState('');
	const [duration, setDuration] = useState('');

	const AddWorkout = (e) => {
		e.preventDefault();

		fetch(`https://fitnessapp-api-ln8u.onrender.com/workouts/addWorkout`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${localStorage.getItem('token')}`
			},
			body: JSON.stringify({
				name: name,
                duration: duration
			})
		})
		.then(res => res.json())
		.then(data => {

			if(data._id) {
				Swal.fire({
					title: 'Success!',
					icon: 'success',
					text: 'Workout Successfully Added'
				})

                navigate("/workouts")

			} else {
				Swal.fire({
					title: 'Error!',
					icon: 'error',
					text: 'Please try again'
				})

                navigate("/movies")

			}
		})
	}  

    console.log(user)

	return(
        (user.id)
        ?
		<>
            <div className='row mt-5'>
                <div className='col-md-6 mx-auto mt-5'>
                <Form onSubmit={e => AddWorkout(e)}>
                    <h2 className='text-center'>
                        Add Workout
                    </h2>

                        <Form.Group>
                            <Form.Label>Name</Form.Label>
                            <Form.Control 
                                type="text" 
                                value={name} 
                                onChange={e => setName(e.target.value)} 
                                required/>
                        </Form.Group>

                        <Form.Group>
                            <Form.Label>Duration</Form.Label>
                            <Form.Control type="text"
                                value={duration} 
                                onChange={e => setDuration(e.target.value)} 
                                required/>
                        </Form.Group>
                        
                        <div className='d-flex justify-content-center'>
                            <Button variant="success" type="submit" className='my-3 mx-3'>Add Workout</Button>
                            <Link className='btn btn-danger my-3 mx-3' to="/movies" >Cancel</Link>
                        </div>
                </Form>
                </div>
            </div>

		</>
        :
        <Navigate to="/" />
	)
}