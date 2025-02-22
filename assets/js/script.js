$(document).ready(function(){
    //Variables for the HTML Document
    //Log in form elements
    $("#timer").hide();
    const formUI = $('#form-ui');
    const formContainer = $('#form-container');
    const codeContainer = $('#code-container');
    const usernameDisplay = $('#user-name');

    //Static credentials for logging in
    let users = [
        {
            userID: 1,
            userName: "John Doe",
            userPassword: "123456"
        },
        {
            userID: 2,
            userName: "Jane Doe",
            userPassword: "123456"
        }
    ];

    //For storing user info in sessionStorage
    let storedUserID = sessionStorage.getItem('userID');
    let storedUsername = "";

    //Clock Variables
    let timeLeft = 3600; //Diri dapat ma punta ang val so static pani for now
    let timer = setInterval(function () {
        timeLeft--;
        $("#timer").text(formatTime(timeLeft));

        if (timeLeft <= 0) {
            clearInterval(timer);
            $("#timer").text("Time's up!");
        }
    }, 1000);

    //Page and code animation
    let activePage = null;
    // Total count is 5 + 4 + 1 = 10.
    // We'll use a global index (0 to 9) to track which snippet is shown.
    let currentIndex = 0;
    let isAnimating = true;

    // Global variable to track current category ("easy", "intermediate", "hard")
    let currentCategory = "easy";

    let codeSnippets = {
        easy: [
            {

                title: "Binary Addition",
                code: `     10101100 + 01010110`
                ,
                submitted: false,
                userAnswer: ""
            },
            {

                title: "Binary Addition",
                code: `     11110000 + 00001111`,
                submitted: false,
                userAnswer: ""
            },
            {
                title: "Binary Addition",
                code: `     10000001 + 01111111 `,
                submitted: false,
                userAnswer: ""
            },
            {
                title: "Binary Subtraction",
                code: `     11001001 - 01000101 `,
                submitted: false,
                userAnswer: ""
            },
            {
                title: "Binary Subtraction",
                code: `     10110111 - 01101100 `,
                submitted: false,
                userAnswer: ""
            }
        ],
        intermediate: [
            {
                title: "Binary to Decimal Conversion",
                code: `     Convert the binary number 
                                .
                                 .
                                  . 
                                .
                               .
                              .
                               .
                                .
                                 .
                                  .
                                    1011 to decimal value. `,
                submitted: false,
                userAnswer: ""
            },
            {

                title: "Decimal to Binary Conversion",
                code: `     What is the binary representation of the decimal number 18? `,
                submitted: false,
                userAnswer: ""
            },
            {
                title: "Binary Addition",
                code: `     What is the sum of 1010 and 0110 in binary?`,
                submitted: false,
                userAnswer: ""
            },
            {
                title: "Counting in Binary",
                code: `     What comes after 111 in binary?`,
                submitted: false,
                userAnswer: ""
            },
            { title: "To be announced", code: "naur?", submitted: false }
        ],

        hard: [
            {
                title: "Even or Odd in Binary",
                code: `      Which of the following binary numbers represents an odd decimal number?`,
                submitted: false,
                userAnswer: ""
            }
        ]
    };

    function toggleDropdown(show) {
        const dropdown = document.getElementById('dropdown'); // Define dropdown

        if (show) {
            $(".signout-btn").show();
            dropdown.style.display = 'block'; // Show the dropdown
            setTimeout(() => {
                dropdown.style.opacity = 1; // Fade in
            }, 10);
        } else {
            dropdown.style.opacity = 0; // Fade out
            setTimeout(() => {
                dropdown.style.display = 'none'; // Hide after fade-out
            }, 300);
        }
    }

// Apply hover event on both .user-name and #dropdown
    $(document).on('mouseenter', '.user-name, #dropdown', function () {
        toggleDropdown(true);
    }).on('mouseleave', '.user-name, #dropdown', function (event) {
        // Check if the new hovered element is outside both .user-name and #dropdown
        if (!$(event.relatedTarget).closest('.user-name, #dropdown').length) {
            toggleDropdown(false);
        }
    });

    // Toggle dropdown on clicking the user-name
    $(".user-name").on("click", function() {
        toggleDropdown();
    });


    $(".signout-btn").on("click", function() {
        sign_out();
    });

    // END Login UI script------------------------------------------------------------------------------------------------------------------------------------- Do not alter unless understood, necessarrrry and desired

    // Make the code animation container scrollable and force a fixed line height
    $("#code-animation-container").css({
        "overflow-y": "auto",
        "line-height": "1.5"
    });

    // Append submitted message element if it doesn't exist
    if ($("#submitted-message").length === 0) {
        $("<div id='submitted-message' style='display:none; color: #0f0; font-weight: bold; font-size: 24px; margin-top: 30px; margin-bottom: 30px;'></div>").insertAfter("#answer-box");
    }

    if (storedUserID) {
        storedUsername = users[storedUserID - 1].userName;
        formUI.hide();
        codeContainer.hide().slideDown();
        usernameDisplay.text(storedUsername).show(); // Show username text if user is logged in
        $(".user-name").show();                        // Show the user-name element
        console.log(storedUsername);
        console.log(storedUserID);
    } else {
        formUI.hide().slideDown();
        codeContainer.hide();
        $(".user-name").hide(); // Ensure the user name element is hidden
        $("#timer").hide(); // if here is no login (basing of the storeUserID then there is no timer)
        console.log(storedUserID);
    }

    formUI.on('click', function (event) {
        if (!$(event.target).closest('#form-container').length) {
            event.stopPropagation();
        }
    });

    $('#log-in').on('click', function (event) {
        event.preventDefault();
        let username = $('#usernameInput').val().trim();
        let password = $('#passwordInput').val();

        let userIndex = users.findIndex(user => user.userName === username && user.userPassword === password);

        if (userIndex !== -1) {
            sessionStorage.setItem('userID', users[userIndex].userID);
            sessionStorage.setItem('userName', users[userIndex].userName);
            usernameDisplay.text(username).show(); // Update and show the username
            $(".user-name").show();                 // Show the user-name element
            formUI.slideUp(300, function () {
                codeContainer.slideDown(300);
            });
            $("#timer").show();
        } else {
            $('#incorrect-credentials').html('<p class="error-message">Incorrect username or password.</p>');
        }
    });

    function sign_out(){
        // Sign-out event listener
        sessionStorage.clear();
        codeContainer.slideUp(300, function () {
            formUI.slideDown(300);
        });
        $("#user-name").text("").hide(); // Clear and hide the displayed username
        $(".user-name").hide();         // Hide the username element
        $("#dropdown").hide();          // Hide the dropdown menu
        $(".signout-btn").hide();       // Hide the sign-out button
        $("#timer").hide();

        storedUserID = null;
        storedUsername = "";
        activePage = null;
        $("#pagination button").removeClass("active");
        console.log('Logged out');
    }


    //Timer functions
    function formatTime(seconds) {
        let minutes = Math.floor(seconds / 60);
        let secs = seconds % 60;
        return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    // Helper functions that map a global index (1-based) to category and local index.
    function getCategory(index) {
        // index is 1-based
        if (index >= 1 && index <= 5) return "easy";
        if (index >= 6 && index <= 9) return "intermediate";
        return "hard";
    }

    function getCategoryIndex(index) {
        // index is 1-based; returns local index (0-based)
        if (index >= 1 && index <= 5) return index - 1;
        if (index >= 6 && index <= 9) return index - 6;
        return 0;
    }

    function updateCode() {
        // Cancel any pending animation timer.
        if (window.animationTimer) {
            clearTimeout(window.animationTimer);
            window.animationTimer = null;
        }

        // Increment a global animation ID.
        window.currentAnimationId = (window.currentAnimationId || 0) + 1;
        const animationId = window.currentAnimationId;

        // Stop and clear any ongoing jQuery animations.
        $("#code-animation-container").stop(true, true).empty();

        let category = getCategory(currentIndex + 1);
        currentCategory = category; // update global category
        let snippet = codeSnippets[category][getCategoryIndex(currentIndex + 1)];

        $("#code-title").text(snippet.title);
        $("#page-indicator").text("Page " + (getCategoryIndex(currentIndex + 1) + 1) + " of " + codeSnippets[category].length);

        if (snippet.submitted) {
            showCodeFinal(snippet.code);
            $("#answer-box").hide();
            $("#submitted-message").text("Answer submitted successfully!").show();
        } else {
            // Pass the animationId to animateCode so that outdated animations can cancel themselves.
            animateCode(snippet.code, animationId);
            $("#user-answer").val("");
            $("#answer-box").show();
            $("#submitted-message").hide();
        }

        // Update navigation buttons.
        $("#prev").attr("disabled", getCategoryIndex(currentIndex + 1) === 0);
        $("#next").attr("disabled", getCategoryIndex(currentIndex + 1) === codeSnippets[category].length - 1);

        generatePagination();
    }

    function animateCode(codeString, animationId) {
        isAnimating = true;
        $("#code-animation-container").empty();

        var container = $("#code-animation-container");
        container.css({
            position: "relative",
            overflow: "hidden",
            height: "45dvh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
        });

        var containerWidth = container.width();
        var containerHeight = container.height();
        var spacing = 12; // Gap between characters
        var totalWidth = codeString.length * spacing;
        var startLeft = (containerWidth - totalWidth) / 2;

        function startAnimationLoop() {
            if (!isAnimating || animationId !== window.currentAnimationId) return;

            let finishedCount = 0;
            const droplets = [];

            function createFallingCharacter(char, index) {
                var $charSpan = $("<span class='droplet'></span>")
                    .text(char)
                    .css({
                        position: "absolute",
                        top: "-50px",
                        left: index * spacing + "px",
                        fontSize: "20px",
                        opacity: 1,
                        display: "inline-block"
                    });

                container.append($charSpan);
                droplets.push($charSpan);

                var fallDuration = 300 + Math.random() * 1000;

                $charSpan.animate(
                    { top: containerHeight - 80 + "px" },
                    fallDuration,
                    "linear",
                    function () {
                        finishedCount++;

                        if (finishedCount === codeString.length) {
                            setTimeout(() => {
                                $("#code-output").text(codeString);
                                droplets.forEach((d, idx) => {
                                    setTimeout(() => {
                                        var randomUpward = Math.random() * 300;
                                        d.animate(
                                            { opacity: 0, top: `-=${randomUpward}px` },
                                            500,
                                            function () {
                                                d.remove();
                                            }
                                        );
                                    }, idx * 100);
                                });

                                setTimeout(startAnimationLoop, 2500); // Restart after fade-out
                            }, 2000);
                        }
                    }
                );
            }

            for (let i = 0; i < codeString.length; i++) {
                setTimeout(() => {
                    if (isAnimating && animationId === window.currentAnimationId) {
                        createFallingCharacter(codeString.charAt(i), i);
                    }
                }, i * 100);
            }
        }

        startAnimationLoop();
    }



    // End of Code Animation ------------------------------------------------------------------------------------------------------------------------------------------
    function showCodeFinal(codeString) {
        isAnimating = false; // Stop animation loop
        var codeLines = codeString.split('\n');
        var container = $("#code-animation-container");
        container.empty();

        $.each(codeLines, function(index, line) {
            var $lineElem = $("<div class='word'>" + line + "</div>");
            $lineElem.css({ opacity: 1 });
            container.append($lineElem);
        });
    }

    $("#submit-answer").click(function(){
        codeSnippets[currentIndex].submitted = true;
        isAnimating = false; // Stop animation when submitted
        showCodeFinal(codeSnippets[currentIndex].code);
        $("#answer-box").hide();
        generatePagination();
    });

    $(".category-button").click(function() {
        $(".category-button").removeClass("active-category"); // Remove active state from all buttons
        $(this).addClass("active-category"); // Add active state to clicked button

        currentCategory = $(this).data("category");
        if (currentCategory === "easy") currentIndex = 0;
        else if (currentCategory === "intermediate") currentIndex = codeSnippets.easy.length;
        else currentIndex = codeSnippets.easy.length + codeSnippets.intermediate.length;
        generatePagination();
        updateCode();
    });

    function generatePagination() {
        $("#level button").removeClass("active-category");

        if (currentCategory !== "intermediate" && currentCategory !== "hard") {
            currentCategory = "easy";
        }

        $("#level button[data-category='" + currentCategory + "']").addClass("active-category");
        $("#pagination").empty();
        let start, end;

        if (currentCategory === "easy") {
            start = 1; end = 5;
        } else if (currentCategory === "intermediate") {
            start = 6; end = 9;
        } else {
            start = 10; end = 10;
        }

        for (var i = start; i <= end; i++) {
            var pageButton = $("<button>" + i + "</button>");

            // Only apply .active if a page has been clicked
            if (i === activePage) {
                pageButton.addClass("active");
            }

            pageButton.click(function () {
                $("#pagination button").removeClass("active"); // Remove .active from all buttons
                $(this).addClass("active"); // Add .active to clicked button

                activePage = parseInt($(this).text()); // Store the active page
                currentIndex = activePage - 1;
                updateCode();
            });

            $("#pagination").append(pageButton);
        }
    }

    updateCode();

    if (performance.navigation.type == performance.navigation.TYPE_RELOAD && storedUserID != null ) {
        $("#timer").show();
        console.log("test sa timer")
    }
});

//Refreshing Issue Solution - Please do not alter or remove

window.onload = function() {
    document.getElementById('loading').style.display = 'none';


    const content = document.getElementById('content');
    content.classList.remove('hidden');
    setTimeout(() => { content.classList.add('visible'); }, 1000); // Small delay to ensure the class change is registered

    setTimeout(function() {
        $('#form-body').addClass('show');
        $('#welcome-lines').addClass('show');
        $('#input-area').addClass('show');
        $('#submit-button-cvr').addClass('show');
        $('#forgot-pass').addClass('show');
    }, 100);
};