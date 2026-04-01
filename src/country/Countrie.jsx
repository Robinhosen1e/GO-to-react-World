import React, { useState } from 'react';
import './country.css'

const country = ({countrie , handleVisitedCountries , handleVisitedFlage}) => {
    // console.log(countrie);

    const [visitrd , setvisited] = useState(false);


    const handleVisited =()=>{
        
        // if(visitrd){
        //     setvisited(false)
        // }else{
        //     setvisited(true)
        // }
        setvisited(visitrd ? false : true);
        handleVisitedCountries(countrie)
    }

    return (
        <div className={`country ${visitrd && 'btn-vi'}`}>
            <img src={countrie.flags.flags.png} alt={countrie.flags.flags.png.alt} />
            <h2>Name :{countrie.name.common}</h2>
            <p>Population : {countrie.population.population}</p>
            <p>Region : {countrie.region.region}</p>
            <p>Area : {countrie.area.area} {countrie.area.area > 300000 ? "Big Country" : "Small Country"}</p>
            <button className='btn' onClick={handleVisited}>
                {visitrd ? 'Visited' : 'Not Visited'}
            </button>
            <button className='btn' onClick={()=>{handleVisitedFlage(countrie.flags.flags.png)}}>Add Visited Flage</button>
        </div>
    );
};

export default country;