import React, { useEffect, useRef, useState } from 'react'
import "./TitleCards.css";
import cards_data from '../../assets/cards/Cards_data';
import { Link } from 'react-router-dom';

const TitleCards = ({title, category}) => {
  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef();
  const handleWheel = () => {
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaV;
  }
  useEffect(()=>{
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxM2MxNTUxYTY4YWQ0MWI0M2M0ZjliMTMxMWFiM2M2MiIsIm5iZiI6MTc1Njg5NjI5MC43Mjk5OTk4LCJzdWIiOiI2OGI4MWMyMjRiMGU4MTc5Mjg4Y2Q4MGYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.emDrV_zqSlMYxRjxfXzde-BSZTj7WbKkSLEbfUiIP0U'
      }
    };

    fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results))
      .catch(err => console.error(err));
    cardsRef.current.addEventListener('wheel', handleWheel);
  },[]);

  return (
    <div className='title-cards'>
      <h2>{title ? title:"Popular on Netflix"}</h2>
      <div className='card-list' ref={cardsRef}>
      {
        apiData.map((card, index) => {
          return <Link to={`/player/${card.id}`} className='card' key={index}>
            <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt=''></img>
            <p>{card.original_title}</p>
            </Link>
        })
      }
      </div>
    </div>
  )
}

export default TitleCards
