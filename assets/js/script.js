$(document).ready(function(){
    //Variables for the HTML Document
    //Log in form elements
    $("#timer").hide();
    const formUI = $('#form-ui');
    const formContainer = $('#form-container');
    const codeContainer = $('#code-container');
    const usernameDisplay = $('#user-name');
    const parser = new DOMParser();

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

    // Question data variables
    let questionsData = []; // Store all questions
    let categories = { easy: [], intermediate: [], hard: [] };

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

    //timer initializer
    if (performance.navigation.type == performance.navigation.TYPE_RELOAD && storedUserID != null ) {
        $("#timer").show();
        console.log("test sa timer")
    }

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

    function updateCode(snippet) {
        // Cancel any pending animation timer
        if (window.animationTimer) {
            clearTimeout(window.animationTimer);
            window.animationTimer = null;
        }

        // Increment a global animation ID
        window.currentAnimationId = (window.currentAnimationId || 0) + 1;
        const animationId = window.currentAnimationId;

        // Stop and clear any ongoing jQuery animations
        $("#code-animation-container").stop(true, true).empty();

        $("#code-title").text(snippet.title);

        if (snippet.submitted) {
            showCodeFinal(snippet.code);
            $("#answer-box").hide();
            $("#submitted-message").text("Answer submitted successfully!").show();
        } else {
            animateCode(snippet.code, animationId);
            $("#user-answer").val("");
            $("#answer-box").show();
            $("#submitted-message").hide();
        }

        // Update navigation buttons
        $("#prev").attr("disabled", currentIndex === 0);
        $("#next").attr("disabled", currentIndex === 9);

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
            width: "100%", // Ensure container respects available space
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            whiteSpace: "pre-wrap", // Preserve spacing & allow wrapping
        });

        const containerWidth = container.width();
        const containerHeight = container.height();
        const spacingX = 12; // Horizontal gap between characters
        const spacingY = 24; // Vertical gap between lines

        // Dynamically calculate max characters per line based on container width
        const maxCharsPerLine = Math.floor(containerWidth / spacingX);

        // Split code into lines, ensuring long lines wrap correctly
        let wrappedLines = [];
        codeString.split("\n").forEach((line) => {
            while (line.length > maxCharsPerLine) {
                wrappedLines.push(line.substring(0, maxCharsPerLine));
                line = line.substring(maxCharsPerLine);
            }
            wrappedLines.push(line);
        });

        function startAnimationLoop() {
            if (!isAnimating || animationId !== window.currentAnimationId) return;

            let finishedCount = 0;
            const droplets = [];

            function createFallingCharacter(char, row, col) {
                var $charSpan = $("<span class='droplet'></span>")
                    .text(char)
                    .css({
                        position: "absolute",
                        top: "-50px",
                        left: col * spacingX + "px",
                        fontSize: "20px",
                        opacity: 1,
                        display: "inline-block",
                        marginTop: "10px",
                        marginLeft: "10px",
                        marginRight: "10px",
                    });

                container.append($charSpan);
                droplets.push($charSpan);

                var fallDuration = 300 + Math.random() * 1000;

                $charSpan.animate(
                    { top: row * spacingY + "px" },
                    fallDuration,
                    "linear",
                    function () {
                        finishedCount++;

                        if (finishedCount === codeString.replace(/\n/g, "").length) {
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
                                    }, idx * 50);
                                });

                                setTimeout(startAnimationLoop, 2500); // Restart after fade-out
                            }, 2000);
                        }
                    }
                );
            }

            let charIndex = 0;
            for (let row = 0; row < wrappedLines.length; row++) {
                for (let col = 0; col < wrappedLines[row].length; col++) {
                    let char = wrappedLines[row][col];
                    setTimeout(() => {
                        if (isAnimating && animationId === window.currentAnimationId) {
                            createFallingCharacter(char, row, col);
                        }
                    }, charIndex * 100);
                    charIndex++;
                }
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
        else if (currentCategory === "intermediate") currentIndex = categories.easy.length;
        else currentIndex = categories.easy.length + categories.intermediate.length;
        generatePagination();
        updateCode();
    });


    function fetchAllQuestions() {
        let apiURL = 'https://fuel.foundationu.com/webservice/rest/server.php';

        $.ajax({
            type: "GET",
            url: apiURL,
            data: {
                wstoken: '5b3c1a16fec330732154c4e449bf3c24',
                wsfunction: 'mod_quiz_get_attempt_data',
                moodlewsrestformat: 'json',
                attemptid: 161489,
                page: 0
            },
            success: function(response) {
                if (response && response.questions) {
                    questionsData = response.questions;
                    categorizeQuestions();
                    generatePagination();
                }
            },
            error: function(xhr, status, error) {
                console.error("Error fetching questions: ", error);
            }
        });
    }

// Function to categorize questions dynamically based on keywords
    function categorizeQuestions() {
        categories = { easy: [], intermediate: [], hard: [] }; // Reset categories

        questionsData.forEach((question, index) => {
            let htmlContent = question.html;
            const parser = new DOMParser();
            const doc = parser.parseFromString(htmlContent, 'text/html');

            const questionText = doc.body.textContent.toLowerCase(); // Extract text content

            // Assign category based on keywords
            if (questionText.includes("easy") || questionText.includes("beginner")) {
                categories.easy.push(index);
            } else if (questionText.includes("intermediate") || questionText.includes("moderate")) {
                categories.intermediate.push(index);
            } else {
                categories.hard.push(index);
            }
        });

        console.log("Categorized Questions: ", categories);
    }

// Function to generate pagination dynamically
    function generatePagination() {
        $("#level button").removeClass("active-category");
        $("#level button[data-category='" + currentCategory + "']").addClass("active-category");
        $("#pagination").empty();

        let questionIndexes = categories[currentCategory] || [];

        if (questionIndexes.length === 0) {
            $("#pagination").append("<p>No questions available in this category.</p>");
            return;
        }

        questionIndexes.forEach((index, i) => {
            let pageNumber = index + 1; // Ensure index consistency across categories
            let pageButton = $("<button>" + pageNumber + "</button>");

            if (pageNumber === activePage) {
                pageButton.addClass("active"); // Ensure correct active class
            }

            pageButton.click(function () {
                $("#pagination button").removeClass("active");
                $(this).addClass("active");

                activePage = pageNumber; // Set activePage correctly
                fetchQuestions(index);
            });

            $("#pagination").append(pageButton);
        });
    }


// Call fetchAllQuestions to initialize
    fetchAllQuestions();



    function fetchQuestions(index) {
        let apiURL = 'https://fuel.foundationu.com/webservice/rest/server.php';

        $.ajax({
            type: "GET",
            url: apiURL,
            data: {
                wstoken: '5b3c1a16fec330732154c4e449bf3c24',
                wsfunction: 'mod_quiz_get_attempt_data',
                moodlewsrestformat: 'json',
                attemptid: 161489,
                page: 0
            },
            success: function(response) {
                if (response && response.questions && response.questions.length > 0) {
                    let htmlContent = response.questions[index].html; // Get the question HTML

                    // Parse HTML string
                    const parser = new DOMParser();
                    const doc = parser.parseFromString(htmlContent, 'text/html');

                    // Extract the question title (first <p> inside .formulation)
                    const titleElement = doc.querySelector(".formulation p span");
                    const title = titleElement ? titleElement.textContent.trim() : `Question ${index + 1}`;

                    // Extract question description (all <p> inside .formulation, excluding the first one)
                    const descriptionElements = doc.querySelectorAll(".formulation p");
                    let description = "";
                    descriptionElements.forEach((p, i) => {
                        if (i !== 0) { // Skip title
                            description += p.textContent.trim() + "\n";
                        }
                    });

                    // Extract examples table
                    const examplesTable = doc.querySelector(".coderunnerexamples");
                    let examples = "";
                    if (examplesTable) {
                        const rows = examplesTable.querySelectorAll("tbody tr");
                        rows.forEach(row => {
                            const input = row.querySelector("td:nth-child(1) pre")?.textContent.trim();
                            const output = row.querySelector("td:nth-child(2) pre")?.textContent.trim();
                            examples += `Input: ${input}\nOutput: ${output}\n\n`;
                        });
                    }

                    // Combine extracted data
                    const questionText = `${title}\n\n${description.trim()}\n\n${examples.trim()}`;

                    console.log("Fetched Question:", questionText);

                    // Update UI with extracted question
                    updateCode({ title: title, code: questionText, submitted: false });
                }
            },
            error: function(xhr, status, error) {
                console.error("Error fetching questions: ", error);
            }
        });
    }



// Call the function to fetch and animate the question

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