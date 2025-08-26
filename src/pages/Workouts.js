import { useEffect, useState, useContext } from 'react';

import UserContext from '../UserContext';
import UserView from '../components/UserView';

export default function Workouts() {

	const { user } = useContext(UserContext);

	const [workouts, setWorkouts] = useState([]);

	const fetchData = () => {
		fetch(`https://fitnessapp-api-ln8u.onrender.com/workouts/getMyWorkouts`, {
			headers: {
				Authorization: `Bearer ${localStorage.getItem('token')}`
			}
		})
		.then(res => res.json())
		.then(data => {

			console.log(data)

		    if (typeof data.message !== "string") {
		    	setWorkouts(data.workouts);
		    } else {
		    	setWorkouts([]);
		    }
		});
	}

	useEffect(() => {
		fetchData()
    }, []);

	return(
		<>
            {
				<UserView workoutsData={workouts} fetchData={fetchData}/>
        	}
        </>
	)
}











