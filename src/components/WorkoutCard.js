import { Card, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function WorkoutCard({ workoutProp }) {

	const { name, duration, status } = workoutProp;

	return (
		<div className="col-md-3 text-center">
			<Card className="mt-3 p-0">
	            <Card.Body>
	                <Card.Title>{ name }</Card.Title>
			        <Card.Text>
						Duration: {duration}
					</Card.Text>
					<Card.Text>
						Status: {status}
					</Card.Text>
	            </Card.Body>
	        </Card>
        </div>
	)
}
