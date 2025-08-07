import React, { useEffect, useState } from 'react';
import { getAllPayments } from '../data/DataFunctions';

const CountryList = () => {

    const [countryList, setCountryList] = useState([]);
    const [Loading, setLoading] = useState(true);

    const fetchCountries = () => {
        setLoading(true);
        try {
            const response = getAllPayments();

            setTimeout(() => {
                console.log("Simulating data fetch delay");
                setCountryList(response);
                setLoading(false);
            }, 1000); 

    
        } catch (error) {
            console.error('Error fetching countries:', error);
    }
    }

    useEffect(() => {
        fetchCountries();
    }, []);

    return (
        <div className="country-list">
            <h2>Country List</h2>
            {Loading ? (
                <p>Loading...</p>
            ) : (
                
                <table className="table table-striped">
                    <thead>
                        <tr>
                        <th>ID</th>
                        <th>Amount</th>
                        <th>Country</th>
                        <th>Currency</th>
                        <th>Date</th>
                        <th>Order ID</th>
                        <th>Tax Code</th>
                        <th>Tax Rate</th>
                        <th>Type</th>
                        </tr>
                    </thead>
                    <tbody>
                        {countryList.map((country, index) => (
                        <tr key={index}>
                            <td>{country.id}</td>
                            <td>{country.amount}</td>
                            <td>{country.country}</td>
                            <td>{country.currency}</td>
                            <td>{country.date}</td>
                            <td>{country.order_id}</td>
                            <td>{country.tax_code}</td>
                            <td>{country.tax_rate}</td>
                            <td>{country.type}</td>
                        </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default CountryList;