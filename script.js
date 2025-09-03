// Smooth scrolling for navigation links

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function(e) {

        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({

            behavior: 'smooth'

        });

    });

});

// Project filter functionality

const filterButtons = document.querySelectorAll('.filter-btn');

const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {

    button.addEventListener('click', () => {

        // Remove active class from all buttons

        filterButtons.forEach(btn => btn.classList.remove('active'));

        // Add active class to clicked button

        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        projectCards.forEach(card => {

            if (filter === 'all' || card.getAttribute('data-category') === filter) {

                card.style.display = 'block';

            } else {

                card.style.display = 'none';

            }

        });

    });

});

// Form submission (basic example)

document.getElementById('contact-form').addEventListener('submit', function(e) {

    e.preventDefault();

    alert('Message sent! (This is a demo, no actual message is sent.)');

    this.reset();

});