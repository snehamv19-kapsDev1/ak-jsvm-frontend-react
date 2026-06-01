
import React from 'react';
import './HomePage.css'; // Import the CSS file for styling

const Introduction = ({ title, imageUrl }) => {
    return ( 
        // <div className='homepage-container' >
            <div >
                <h1>{title}</h1>
                <div>
                    <img src={imageUrl} alt="banner"/>
                </div>
                <p>
                At Janaseva Vishwast Mandal, Aarogya Kendra, we are deeply committed to delivering high-quality, compassionate, and affordable healthcare services to low-income families and marginalized communities. Rooted in a strong sense of social responsibility, our mission is to ensure that no individual is denied access to essential medical care due to financial constraints.
                </p>
                <p>
                This noble initiative began in 1971, when a visionary group of respected doctors in Sangli came together with a shared purpose — to serve the underserved. What started as a modest community effort has now flourished into one of the most trusted and impactful non-profit healthcare organizations in the region.
                </p>
                <p>
                Over the decades, Aarogya Kendra has grown in both scale and scope, expanding its reach through dedicated clinics, outreach programs, and preventive health initiatives. Our team of qualified medical professionals, supported by compassionate volunteers and staff, works tirelessly to uphold the values of empathy, dignity, and inclusiveness in every aspect of care.
                </p>
                <p>
                By bridging the gap between modern medical science and the pressing healthcare needs of the underprivileged, Janaseva Vishwast Mandal continues to be a beacon of hope and healing for countless individuals and families.
                </p>
            </div>
            

    );
}
export default Introduction;
