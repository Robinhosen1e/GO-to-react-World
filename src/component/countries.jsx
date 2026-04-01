import React, { use, useState } from 'react';
import Country from '../country/Countrie';
import './countries.css'
import country from '../country/Countrie';

const countries = ({countriesPromise}) => {

    const [visitedCountries , SetVisitedCountries] = useState([]);
    const [visitedFlage , SetVisitedFlage] = useState([]);


    const handleVisitedCountries =(countrie)=>{
        console.log('Visited Countries' , countrie);
        const newVisitedCountries = [...visitedCountries , countrie];
        SetVisitedCountries(newVisitedCountries);
    }

    const handleVisitedFlage =(flage)=>{
        const newVisitedFlage =[...visitedFlage, flage];
        SetVisitedFlage(newVisitedFlage);
    }


    const countriesData = use(countriesPromise)
    const countries =countriesData.countries;
    console.log(countries);
    return (
        <div>
            <h2>In the countries : {countries.length}</h2>
            <h4>Total countries visited : {visitedCountries.length} </h4>
            <h4>Total flage visited : {visitedCountries.length} </h4>
            <ol>
                {
                   visitedCountries.map(countrie=> <li> key={countrie.cca3.cca3} {countrie.name.common}</li>) 
                }
            </ol>

            <div>
                {
                    visitedFlage.map(flag => <img src={flag}></img>)
                }
            </div>

            <div className='countries'>
                {
                 countries.map(countrie => <Country handleVisitedFlage={handleVisitedFlage} key={countrie.cca3.cca3} countrie={countrie} handleVisitedCountries={handleVisitedCountries}></Country>)
                }
            </div>
        </div>
    );
};

export default countries;