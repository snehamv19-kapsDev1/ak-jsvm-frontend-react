// src/components/EventCard.jsx
import React from 'react';
// Don't import CSS here, it's handled by EventsPage or your main App.js
// Make sure Font Awesome is linked in your public/index.html or similar entry point

const EventCard = ({ event }) => {
    return (
        <article className="event-card">
            {/* <div className="event-card-image">
                <img src={event.image} alt={event.altText} />
                <div className="event-card-date-badge">
                    {event.day}<span className="month">{event.month}</span>
                </div>
            </div> */}
            <div className="event-card-content">
                <h2 className="event-card-title">{event.title}</h2>
                <div className="event-card-meta">
                    <span><i className="icon fas fa-calendar-alt"></i> {event.date}</span>
                    <span><i className="icon fas fa-clock"></i> {event.time}</span>
                    <span><i className="icon fas fa-map-marker-alt"></i> {event.location}</span>
                </div>
                <p className="event-card-description">
                    {event.description}
                </p>
                <div className="event-card-actions">
                    <a href={event.buttonLink} className="event-card-button">
                        {event.buttonText}
                    </a>
                </div>
            </div>
        </article>
    );
};

export default EventCard;