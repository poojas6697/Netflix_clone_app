import React, { useEffect, useState } from 'react'
import "./Player.css";
import back_arrow_icon from '../../assets/back_arrow_icon.png';
import { useNavigate, useParams } from 'react-router-dom';
const Player = () => {

  const {id} = useParams();
  const navigate = useNavigate();
  const [apiData, setApiData] = useState({
    name : "",
    key: "",
    published_at:"",
    typeof : ""
  })


  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxM2MxNTUxYTY4YWQ0MWI0M2M0ZjliMTMxMWFiM2M2MiIsIm5iZiI6MTc1Njg5NjI5MC43Mjk5OTk4LCJzdWIiOiI2OGI4MWMyMjRiMGU4MTc5Mjg4Y2Q4MGYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.emDrV_zqSlMYxRjxfXzde-BSZTj7WbKkSLEbfUiIP0U'
    }
  };

    useEffect(() => {
        fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
        .then(response => response.json())
       // .then(response => console.log(response.results[0]))
        .then(response => setApiData(response.results[0]))
        .catch(err => console.error(err));
    },[])
  
    
  return (
    <div className='player'>
      <img src={back_arrow_icon} alt="" onClick={() => {navigate(-2)}}/>
      
      <iframe width='90%' height='90%' src={`https://www.youtube.com/embed/${apiData.key}`} title='trailer' frameBorder='0' allowFullScreen>  </iframe>
      <div className='player-info'>
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}

export default Player