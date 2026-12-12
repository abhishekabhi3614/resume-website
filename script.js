```javascript
$(document).ready(function () {

    // 1. Set current year in footer and current date in Bio-Data
    const today = new Date();

    $('#year').text(today.getFullYear());

    $('#current-date').text(today.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    }));

    // 2. Dark Mode Toggle with LocalStorage persistence
    if (localStorage.getItem('theme') === 'dark') {
        $('body').addClass('dark-mode');
        $('#theme-toggle').text('Light Mode');
    }

    $('#theme-toggle').on('click', function () {
        $('body').toggleClass('dark-mode');

        const isDark = $('body').hasClass('dark-mode');

        $(this).text(isDark ? 'Light Mode' : 'Dark Mode');

        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });

    // 3. Print / Save as PDF trigger
    $('#print-btn').on('click', function () {
        window.print();
    });

    // 4. Smooth fade-in animation for main content
    $('.container').hide().fadeIn(400);

});
```
