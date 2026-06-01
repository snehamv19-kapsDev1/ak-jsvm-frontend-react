import React from "react";


import MasonryCollage from '../Utils/MasonryCollage.jsx';
import './AboutUs.css'; // Import the CSS file for styling

const AboutUs = () => {
    const img_captions = [
        'Dr. S. B. Kulkarni',
        'Appasaheb Natu',
        'Dr. R. K. Diwan',
    ];
    const placeholders = [
        'https://via.placeholder.com/400x300?text=Image+1',
        'https://via.placeholder.com/400x300?text=Image+2',
        'https://via.placeholder.com/400x300?text=Image+3',
      ];
      const images = [
        './about-us/Founder1.png',
        './about-us/Founder2.png',
        './about-us/Founder3.png',
      ];
      const imgUrls = [0,1,2].map(i => images[i] || placeholders[i]);

      const oldImages1 = [
        './about-us/oldpics/oldpic1.jpg',
        './about-us/oldpics/oldpic2.jpg',
        './about-us/oldpics/oldpic3.png',
        './about-us/oldpics/oldpic5.png',
        './about-us/oldpics/oldpic4.png',
        './about-us/oldpics/oldpic6.png',

      ];

      const oldImages2 = [
        './about-us/oldpics/oldpic7.jpg',
        './about-us/oldpics/oldpic8.jpg',
        './about-us/oldpics/oldpic9.jpg',        
      ]

      const renovationImages1 = [
        './about-us/oldpics/renovation1.jpg',
        './about-us/oldpics/renovation2.jpg',
        './about-us/oldpics/renovation3.jpg',
        './about-us/oldpics/renovation4.jpg',
        './about-us/oldpics/renovation5.jpg',

      ]
      const niwaraImages1 = [
        './about-us/oldpics/niwara3.jpg',
        './about-us/oldpics/niwara1.jpeg',
        './about-us/oldpics/niwara4.jpg',
        './about-us/oldpics/niwara2.jpeg',
        './about-us/oldpics/niwara6.jpg',
        './about-us/oldpics/niwara5.jpg',

      ]
  return (
    <>
    <div className="aboutus-container ">

      <h1>Janaseva Vishwastt Mandal, Madhavnagar </h1>
      <h2>Dr. S. B. Kulkarni Aarogy Kendra</h2>
      <p> Forming up a charitable organization is a very challenging task. Having the idea in mind, having the courage to implement it, 
          keeping the goal as the central focus, giving the idea the form of an organization, and continuing to serve it selflessly 
          and tirelessly is a very long journey. One such organization in Sangli district that fits all these criteria perfectly is the one dedicated 
          to patient service.
      </p>
      <h2>Pioneers of Our Journey</h2>
      <div className="three-images-row">
        {imgUrls.map((src, i) => (
            <figure key={i} className="image-card">
            <img src={src} alt={img_captions[i]} className="image-card__img" />
            <figcaption className="image-card__caption">{img_captions[i]}</figcaption>
            </figure>
        ))}
      </div>
      <p>
        A bold step was taken to ensure that the poor and needy people of the society get treatment at a reasonable cost, 
        staying away from casteism and politics. Through the efforts of Dr. S. B. Kulkarni, Dr. R. K. Diwan, Shri Appasaheb’s grandson, 
        Dr. B. A. Khot, Dr. G. S. Joshi, this charitable organization was inaugurated on August 1, 1971, 
        under the name of Arogya Kendra Madhavnagar.
      </p>
      <MasonryCollage images={oldImages1} />
      <p>
          With an intent to extend our work for more people, in year 1991, Arogya Kendra building got constructed.
      </p>
      <MasonryCollage images={oldImages2} />
      <div>
        <img src='./about-us/oldpics/oldbuilding.jpg' alt="About" />
        <figure>Completed building in year 1993.</figure>


      </div>
      <p>
          For providing more facilities, and for convenience, the building was renovated.
      </p>
      <MasonryCollage images={renovationImages1} />

    <h1>
        Nivara Jyestha Sevashram
    </h1>
    Since service is the goal, the organization started a senior citizen shelter named Nivara in June 2017 
    with the aim of providing support and treatment to needy senior citizens who are bedridden or alone.

    <MasonryCollage images={niwaraImages1} />
    <h1>
        Today We Stand As 
    </h1>
    <div>
          <img src='/new-building_border.png' alt="About" />
      </div>
    </div>    

    </>
  );
};

export default AboutUs;
