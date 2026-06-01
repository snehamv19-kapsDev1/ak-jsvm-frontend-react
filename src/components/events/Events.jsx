import React from 'react';
import EventCard from './EventCard'; // We'll create this next
import "../events/Events.css";
const Events = () => {
  const defaultEvent = [
    {
        id: 1,
        image: "https://via.placeholder.com/600x400/9e50e0/ffffff?text=Tech+Conference",
        altText: "Inauguration of Vruddha Seva Ashram in Madhavnagar",
        day: "25",
        month: "Jul",
        title: "Annual Tech Innovation Conference",
        date: "Fri, Aug 2, 2024",
        time: "9:00 AM - 5:00 PM PDT",
        location: "Vancouver Convention Centre",
        description: "The Vruddha Seva Ashram at Dr. S. B. Kulkarni Health Center here was inaugurated. The inauguration ceremony of the Vruddha Seva Ashram and the publication of the institution's inspiration were performed by Shri Nitish Bharadwaj, All India Vice President of Sanskar Bharati and senior artist.",
        buttonText: "Learn More",
        buttonLink: "#"
    },
  ]
    // This would typically come from an API call, a global state, or props
    const events = [
        {
            id: 1,
            image: "https://via.placeholder.com/600x400/9e50e0/ffffff?text=Tech+Conference",
            altText: "Inauguration of Vruddha Seva Ashram in Madhavnagar",
            day: "25",
            month: "Jul",
            title: "Annual Tech Innovation Conference",
            date: "Fri, Aug 2, 2024",
            time: "9:00 AM - 5:00 PM PDT",
            location: "Vancouver Convention Centre",
            description: "The Vruddha Seva Ashram at Dr. S. B. Kulkarni Health Center here was inaugurated. The inauguration ceremony of the Vruddha Seva Ashram and the publication of the institution's inspiration were performed by Shri Nitish Bharadwaj, All India Vice President of Sanskar Bharati and senior artist.",
            buttonText: "Learn More",
            buttonLink: "#"
        },
        {
            id: 2,
            image: "https://via.placeholder.com/600x400/3cb371/ffffff?text=Community+Market",
            altText: "Test Event",
            day: "10",
            month: "Aug",
            title:  "Test Event",
            date: "Sat, Aug 10, 2024",
            time: "10:00 AM - 3:00 PM PDT",
            location: "Langley City Park",
            description: "Support local artisans, enjoy fresh produce, and family-friendly activities at our vibrant summer market.",
            buttonText: "View Vendors",
            buttonLink: "#"
        },
    ];

    return (
      <>
        <div className="container">
        <header className="page-header">
            <h1>Upcoming Events</h1>
            <p>Join us for an exciting array of events designed to inspire, educate, and connect our community. Explore what's coming up!</p>
        </header>

        <section className="event-grid">
            {defaultEvent.map(event => (
                <EventCard key={event.id} event={event} />
            ))}
            {/* {events.map(event => (
                <EventCard key={event.id} event={event} />
            ))} */}
        </section>
        </div>
        <div className="container">
            <header className="page-header">
                <h1>Past Events</h1>
            </header>

            <section className="event-grid">
                {events.map(event => (
                    <EventCard key={event.id} event={event} />
                ))}
            </section>
        </div>
        </>
    );
};
export default Events;

