import React, { useReducer, useState } from 'react'; 

const CountryForm = () => {

    const initialState = {
        name: '',   
        code: '',
        currency: ''
    };

    const reducerFun = (state, data) => {
        return {
            ...state, 
            [data.field]: data.value
        };
    };

    const [country, dispatch] = useReducer(reducerFun, initialState);

    const [countryList, setCountryList] = useState([]);



    // const [countryName, setCountryName] = useState('');
    // const [countryCode, setCountryCode] = useState('');
    // const [countryCurrency, setCountryCurrency] = useState('');

    // const handleCountryName = (e) => {
    //     setCountryName(e.target.value);
    // }   

    // const handleCountryCode = (e) => {
    //     setCountryCode(e.target.value);
    // }

    // const handleCountryCurrency = (e) => {
    //     setCountryCurrency(e.target.value);
    // }   

    const handleChange = (e) => {
        dispatch({
            field: e.target.id,
            value: e.target.value
        });
    }



    const HandleSubmit = (e) => {
        e.preventDefault();
        
        setCountryList([...countryList, country]);
        // Reset the form fields
        dispatch({ field: 'name', value: '' });
        dispatch({ field: 'code', value: '' });
        dispatch({ field: 'currency', value: '' }); 
    }

    return (
        <section className="country-form-section">
            <form onSubmit={HandleSubmit} className="country-form">
            <div className="form-group">
                <label htmlFor="countryName">Country Name</label>
                <input type="text" onChange={handleChange} value={country.name} id="name" className="form-control" placeholder="Enter country name" />
            </div>

            <div className="form-group">
                <label htmlFor="countryCode">Country Code</label>
                <input type="text" onChange={handleChange} value={country.code} id="code" className="form-control" placeholder="Enter country code" />
            </div>

            <div className="form-group">
                <label htmlFor="countryCurrency">Country Currency</label>
                <input type="text" onChange={handleChange} value={country.currency} id="currency" className="form-control" placeholder="Enter country currency" />
            </div>
            <button type="submit" className="btn btn-primary">Submit</button>
            </form>

            <h4>Live Status</h4>
            <p>Country Name: {country.name}</p>
            <p>Country Code: {country.code}</p>
            <p>Country Currency: {country.currency}</p>
            <hr />

            <h2>List of Country</h2>
            <ul className="list-group">
                {countryList.map((item, index) => (
                    <li key={index} className="list-group-item">
                        {item.name} - {item.code} - {item.currency}
                    </li>
                ))}
            </ul>
            <hr />
        </section>    
    );
}

export default CountryForm;