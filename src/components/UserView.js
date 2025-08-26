import React, { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import WorkoutCard from './WorkoutCard';

export default function UserView({ workoutsData }) {

	console.log("hello"+workoutsData)
	const [workouts, setWorkouts] = useState([]);

	useEffect(() => {
		const workoutsArr = workoutsData.map(workout => {
			return (
				<WorkoutCard workoutProp={workout} key={workout._id}/>
			)
		})

		setWorkouts(workoutsArr)
	}, [workoutsData])

	return(
		<>
			<Container fluid className="px-5 py-4">
				<h1 className='text-center mt-5'>Workouts</h1>
					<div className="row mt-3 pt-5 justify-content-center">
						{ 
							workoutsData.length > 0 ? workouts : "Add A Workout First!" 
						}
					</div>
			</Container>
		</>
		)
}