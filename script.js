document.addEventListener('DOMContentLoaded', function() {
    const searchBar = document.getElementById('searchBar');
    const searchResults = document.getElementById('searchResults'); 

    const books = [
        { title: 'Final Offer', pdf: 'book1.pdf' },
        { title: 'Once Upon A Broken Heart', pdf: 'book2.pdf' },
        { title: 'A Very Large Expanse of the Sea', pdf: 'book3.pdf' },
        { title: 'Things We Left Behind', pdf: 'book4.pdf' },
        { title: 'The Grandest Game', pdf: 'book5.pdf' },
        { title: 'The Chalice of the Gods', pdf: 'book6.pdf' },
        { title: 'The Cruel Prince', pdf: 'book7.pdf' },
        { title: 'Iron Flame', pdf: 'book8.pdf' },
        { title: 'House of Flame and Shadow', pdf: 'book9.pdf' },
        { title: 'Riley Thorn and the Dead Guy Next Door', pdf: 'book10.pdf' },
        { title: 'Murder Road', pdf: 'book11.pdf' },
        { title: 'Powerless', pdf: 'book12.pdf' },
        { title: 'The Reappearance of Rachel Price', pdf: 'book13.pdf' },
        { title: 'Dead Girls Walking', pdf: 'book14.pdf' },
        { title: 'Wild Eyes', pdf: 'book15.pdf' },
        { title: 'Yellowface', pdf: 'book16.pdf' },
        { title: 'Archer\'s Voice', pdf: 'book17.pdf' },
        { title: 'Love Unwritten', pdf: 'book18.pdf' },
        { title: 'King of Wrath', pdf: 'book19.pdf' },
        { title: 'The Locked Door', pdf: 'book20.pdf' },
        { title: 'Watch Me', pdf: 'book21.pdf' }
    ];

    searchBar.addEventListener('input', function() {
        const query = searchBar.value.toLowerCase();
        searchResults.innerHTML = '';

        const filteredBooks = books.filter(book => book.title.toLowerCase().includes(query));
        
        if (filteredBooks.length > 0) {
            filteredBooks.forEach(book => {
                const result = document.createElement('div');
                result.classList.add('search-result');
                result.innerHTML = `
                    <p>${book.title}</p>
                    <a href="${book.pdf}" target="_blank">Read Now</a>
                `;
                searchResults.appendChild(result);
            });
        } else {
            searchResults.innerHTML = '<p>Sorry, this book isn\'t available.</p>';
        }
    });

    // Slideshow functionality
    let slideIndex = 0;
    const slides = document.getElementsByClassName("mySlides");
    const dots = document.getElementsByClassName("dot");
    const prev = document.querySelector('.prev');
    const next = document.querySelector('.next');
    let slideInterval;

    function showSlides(n) {
        if (n >= slides.length) { slideIndex = 0; }
        if (n < 0) { slideIndex = slides.length - 1; }

        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";  
        }

        for (let i = 0; i < dots.length; i++) {
            dots[i].classList.remove("active");
        }

        slides[slideIndex].style.display = "block";  
        dots[slideIndex].classList.add("active");
    }

    function nextSlide() {
        slideIndex++;
        showSlides(slideIndex);
    }

    function prevSlide() {
        slideIndex--;
        showSlides(slideIndex);
    }

    function currentSlide(n) {
        slideIndex = n;
        showSlides(slideIndex);
    }

    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    }

    function pauseSlideShow() {
        clearInterval(slideInterval);
    }

    // Initialize slideshow
    showSlides(slideIndex);
    startSlideShow();

    // Next/previous controls
    next.addEventListener('click', function() {
        nextSlide();
        pauseSlideShow();
        startSlideShow();
    });

    prev.addEventListener('click', function() {
        prevSlide();
        pauseSlideShow();
        startSlideShow();
    });

    // Dot controls
    for (let i = 0; i < dots.length; i++) {
        dots[i].addEventListener('click', function() {
            currentSlide(i);
            pauseSlideShow();
            startSlideShow();
        });
    }
});
