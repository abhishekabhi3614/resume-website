```javascript
$(document).ready(function () {

    // 1. Set Current Year in Footer
    const today = new Date();

    $('#year').text(today.getFullYear());

    // 2. Set Current Date in Bio-Data
    $('#current-date').text(
        today.toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        })
    );

    // 3. Dark Mode Toggle
    if (localStorage.getItem('theme') === 'dark') {
        $('body').addClass('dark-mode');
        $('#theme-toggle').text('Light Mode');
    }

    $('#theme-toggle').on('click', function () {

        $('body').toggleClass('dark-mode');

        const isDark = $('body').hasClass('dark-mode');

        $(this).text(isDark ? 'Light Mode' : 'Dark Mode');

        localStorage.setItem(
            'theme',
            isDark ? 'dark' : 'light'
        );
    });

    // 4. Print / Save as PDF
    $('#print-btn').on('click', function () {
        window.print();
    });

    // 5. Smooth Fade-in Animation
    $('.container').hide().fadeIn(400);

});
```
