       const eventsData = [
            {
                id: 1,
                title: "Incand 2023",
                type: "incand",
                date: "2023-10-15",
                endDate: "2023-10-18",
                description: "The annual cultural fest of NIT Silchar. It is one of the most awaited events of the college. This falls in the month of February. Students from various college from all over the country participate in this festival.",
                image: ".//incand.png",
                location: "Main Auditorium",
                registrationLink: "#",
                featured: true
            },
            {
                id: 2,
                title: "Techno Management Fest",
                type: "techno",
                date: "2023-11-05",
                endDate: "2023-11-07",
                description: "Tecnoesis is the technical festival of NIT Silchar. This fest falls in the month of October. Here we see young and energetic minds showing their skills. Various events like Robotics, Paper Presentations, Quizzes & lots of exciting events take place for a span of three days.",
                image: "./Tecnoesis.png",
                location: "Tech Park",
                registrationLink: "#",
                featured: true
            },
            {
                id: 3,
                title: "Bihu Celebration",
                type: "Bihu",
                date: "2023-04-15",
                endDate: "2023-04-15",
                description: "Traditional Assamese festival celebrating the new year and harvest season. Enjoy traditional dance, music, and Assamese cuisine.",
                image: "https://im.hunt.in/cg/silchar/City-Guide/Bihu-Dance-of-Assam.jpg",
                location: "Open Ground",
                registrationLink: "#",
                featured: false
            },
            {
                id: 4,
                title: "Chhath Puja",
                type: "Chhath",
                date: "2023-11-19",
                endDate: "2023-11-19",
                description: "Ancient Hindu festival dedicated to the Sun God celebrated with great devotion. Join us for the evening rituals and prayers.",
                image: "https://theglobalhues.com/wp-content/uploads/2024/10/Chhath-Puja-2024-All-About-The-Festival-Its-Significance.webp",
                location: "Campus Lake",
                registrationLink: "#",
                featured: false
            },
            {
                id: 5,
                title: "Posua",
                type: "Posua",
                date: "2023-04-13",
                endDate: "2023-04-13",
                description: "POSUA is the annual celebration of RONGALI BIHU in NIT Silchar that marks the beginning of the Hindu Solar Calender Year. It is a showcase of Assamese culture and features performances such as the traditional Bihu and other cultural performances by famous Assamese personalities. It is generally held in the month of April.",
                image: "./posua.png",
                location: "Community Hall",
                registrationLink: "#",
                featured: false
            },
            {
                id: 6,
                title: "Oikyotan",
                type: "Oikyotaan",
                date: "2023-09-21",
                endDate: "2023-09-23",
                description: "The harmonious composition of unity – is the annual cultural fest in NIT Silchar celebrated with great fervor to welcome the Bengali New Year. Held every April, Oikyotaan brings together hearts and souls in a vibrant celebration of tradition, togetherness, and cultural pride. It is more than just a fest—it's a reflection of unity, joy, and the spirit of new beginnings.",
                image: ".//image.png",
                location: "Central Lawn",
                registrationLink: "#",
                featured: true
            },
            {
                id: 7,
                title: "Sports",
                type: "Sports",
                date: "2023-12-10",
                endDate: "2023-12-12",
                description: "The Institute has a playground measuring 150m X 90m with facility for playing football, Cricket, Hockey, and other games. The institute is also having a Sports Complex for providing various types of outdoor and indoor games to students of this Institute. NIT Silchar also has a hard court for playing basketball and is provided with hard courts for playing Volleyball and Badminton. It has got a Lawn Tennis court within the campus. Overall, the institute has sufficient facilities for games and sports",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkuvamhd_l5WNQ7Rh3Hvbf5ThSYjTSqUYyVQ&s",
                location: "Sports Complex",
                registrationLink: "#",
                featured: false
            },
            {
                id: 8,
                title: "Tech Workshop Series",
                type: "techno",
                date: "2023-11-12",
                endDate: "2023-11-14",
                description: "Hands-on workshops on emerging technologies like AI, IoT and Blockchain. Learn from industry experts and enhance your skills.",
                image: ".//get.jpg",
                location: "Computer Center",
                registrationLink: "#",
                featured: false
            }
        ];

        // DOM Elements
        const eventsContainer = document.getElementById('events-container');
        const modal = document.getElementById('modal');
        const closeModal = document.getElementById('close-modal');
        const modalTitle = document.getElementById('modal-title');
        const modalDate = document.getElementById('modal-date');
        const modalLocation = document.getElementById('modal-location');
        const modalImage = document.getElementById('modal-image');
        const modalDescription = document.getElementById('modal-description');

        // Format date
        function formatDate(dateString) {
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            return new Date(dateString).toLocaleDateString(undefined, options);
        }

        // Display events
        function displayEvents(events) {
            eventsContainer.innerHTML = '';
            
            events.forEach(event => {
                const eventCard = document.createElement('div');
                eventCard.className = 'event-card';
                eventCard.innerHTML = `
                    <div class="event-image">
                        <img src="${event.image}" alt="${event.title}">
                    </div>
                    <div class="event-content">
                        <p class="event-date">${formatDate(event.date)}</p>
                        <h3 class="event-title">${event.title}</h3>
                        <p class="event-description">${event.description.substring(0, 100)}...</p>
                        <div class="event-meta">
                            <span class="event-type">${event.type}</span>
                            <a href="#" class="view-details" data-id="${event.id}">View Details <i class="fas fa-arrow-right"></i></a>
                        </div>
                    </div>
                `;
                
                eventsContainer.appendChild(eventCard);
            });
            
            // Add event listeners to view details buttons
            document.querySelectorAll('.view-details').forEach(button => {
                button.addEventListener('click', function(e) {
                    e.preventDefault();
                    const eventId = parseInt(this.getAttribute('data-id'));
                    const event = eventsData.find(ev => ev.id === eventId);
                    
                    if (event) {
                        showEventDetails(event);
                    }
                });
            });
        }

        // Show event details in modal
        function showEventDetails(event) {
            modalTitle.textContent = event.title;
            modalDate.textContent = `Date: ${formatDate(event.date)}${event.endDate ? ' to ' + formatDate(event.endDate) : ''}`;
            modalLocation.textContent = `Location: ${event.location}`;
            modalImage.src = event.image;
            modalImage.alt = event.title;
            modalDescription.textContent = event.description;
            
            modal.classList.add('active');
        }

        // Close modal
        closeModal.addEventListener('click', function() {
            modal.classList.remove('active');
        });

        // Close modal when clicking outside
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });

        // Filter buttons functionality
        document.querySelectorAll('.filter-btn').forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                document.querySelectorAll('.filter-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                
                // Add active class to clicked button
                this.classList.add('active');
                
                const filter = this.textContent.toLowerCase();
                
                if (filter === 'all events') {
                    displayEvents(eventsData);
                } else {
                    const filteredEvents = eventsData.filter(event => 
                        event.type.toLowerCase() === filter
                    );
                    displayEvents(filteredEvents);
                }
            });
        });

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            displayEvents(eventsData);
        });
    
