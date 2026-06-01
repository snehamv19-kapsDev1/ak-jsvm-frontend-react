import React from 'react';
import Introduction from './Introduction';
import WhoWeAre from '../about-us/WhoWeAre';
import MessageForm from '../contact-us/MessageForm';
import Facilities from './Facilities';

const Home = () => {
    return (
        <div className='homepage-container' >
            <Introduction
                title={"A charitable organization committed to providing quality healthcare services to the poor and needy in the society, while upholding ethical values. "}
                imageUrl={"/Banner.png"}
            />
            <WhoWeAre imageUrl={"/new-building_border.png"} />
            <Facilities />
            <MessageForm />
        </div>
    );
}

export default Home;