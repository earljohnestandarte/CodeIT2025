// Create the Matrix Rain Effect
const canvas = document.createElement("canvas");
canvas.id = "matrix-canvas";
document.body.prepend(canvas);

const ctx = canvas.getContext("2d");

// Set canvas size
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const columns = Math.floor(canvas.width / 15);
const drops = Array(columns).fill(0);

function drawMatrix() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.1)"; // Fading background effect
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#0f0"; // Green matrix text
    ctx.font = "15px monospace";

    for (let i = 0; i < drops.length; i++) {
        const text = Math.random() > 0.5 ? "1" : "0"; // Randomly select 1 or 0
        ctx.fillText(text, i * 15, drops[i] * 15);

        if (drops[i] * 15 > canvas.height && Math.random() > 0.95) {
            drops[i] = 0; // Reset to top randomly
        }

        drops[i]++;
    }
}

setInterval(drawMatrix, 100);

// Adjust canvas size on window resize
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

$(document).ready(function () {
    // Make the code animation container scrollable and force a fixed line height
    $("#code-animation-container").css({
        "overflow-y": "auto",
        "line-height": "1.5"
    });

    // Append submitted message element if it doesn't exist
    if ($("#submitted-message").length === 0) {
        $("<div id='submitted-message' style='display:none; color: #0f0; font-weight: bold; font-size: 24px; margin-top: 30px; margin-bottom: 30px;'></div>").insertAfter("#answer-box");
    }

    const formUI = $('#form-ui');
    const formContainer = $('#form-container');
    const codeContainer = $('#code-container');
    const usernameDisplay = $('#username');
    const logBtn = $('#log-btn');

    let users = [
        { userID: 1, userName: "John Doe", userPassword: "123456" },
        { userID: 2, userName: "Jane Doe", userPassword: "123456" }
    ];
    let storedUserID = sessionStorage.getItem("userID");
    let storedUserName = sessionStorage.getItem("userName");
    if (storedUserID && storedUserName) {
        let user = users.find(user => user.userID == storedUserID);
        if (user) {
            logBtn.css("display", "block");
            formUI.hide();
            codeContainer.show();
            usernameDisplay.text(user.userName);
        } else {
            sessionStorage.removeItem('userID');
            logBtn.hide();
            formUI.show();
            codeContainer.hide();
        }
    } else {
        logBtn.css('display', 'none');
        formUI.show();
        codeContainer.hide();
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
            usernameDisplay.text(username);
            logBtn.css("display", "block");
            formUI.fadeOut(300, function () {
                codeContainer.fadeIn(300);
            });
        } else {
            $('#incorrect-credentials').html('<p class="error-message">Incorrect username or password.</p>');
        }
    });

    logBtn.on('click', function () {
        sessionStorage.clear();
        codeContainer.fadeOut(300, function () {
            formUI.fadeIn(300);
        });
        $('#username').text("");
        logBtn.css('display','none');
    });

    // Define code snippets (each now includes a submitted property)
    var codeSnippets = {
        easy: [
            {

                title: "Binary Addition",
                code: `       
     10101100 
   + 01010110 
   `
                ,
                submitted: false,
                userAnswer: ""
            },
            {

                title: "Binary Addition",
                code: `     
     11110000 
   + 00001111 
   `,
                submitted: false,
                userAnswer: ""
            },
            {
                title: "Binary Addition",
                code: `
     10000001 
   + 01111111 
   `,
                submitted: false,
                userAnswer: ""
            },
            {
                title: "Binary Subtraction",
                code: `    
    11001001 
  - 01000101 
  `,
                submitted: false,
                userAnswer: ""
            },
            {
                title: "Binary Subtraction",
                code: `     
    10110111 
   -01101100 
   `,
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

    // Total count is 5 + 4 + 1 = 10.
    // We'll use a global index (0 to 9) to track which snippet is shown.
    var currentIndex = 0;
    var isAnimating = true;
    // Global variable to track current category ("easy", "intermediate", "hard")
    var currentCategory = "easy";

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
        container.css({ position: "relative", overflow: "hidden", height: "200px", display: "flex", alignItems: "center", justifyContent: "center" });

        var animationDuration = 2000;
        var fallingSpeed = Math.max(300, 5000 - codeString.length * 50);

        var $outputBlock = $("<pre></pre>").css({
            position: "absolute",
            whiteSpace: "pre-wrap",
            fontSize: "18px",
            margin: "0",
            padding: "10px",
            minHeight: "1em",
            top: "30%", // Centered vertically in the container
            transform: "translateY(-50%)",
            visibility: "hidden"
        });

        container.append($outputBlock);

        function createFallingCharacter(char, index) {
            var $charSpan = $("<span></span>")
                .text(char)
                .css({
                    position: "absolute",
                    top: "-40px", // Start from the top
                    left: `${index * 9.8 + 20}px`,
                    fontSize: "18px",
                    opacity: 0,
                    transition: `top ${fallingSpeed}ms linear, opacity 500ms ease-in-out`,
                    display: "inline-block"
                });

            container.append($charSpan);
            setTimeout(() => {
                $charSpan.css({
                    top: "24%", // Move to the middle part where the final output appears
                    opacity: 1,
                });
            }, 50);

            setTimeout(() => {
                $charSpan.remove();
                var currentText = $outputBlock.text();
                $outputBlock.css("visibility", "visible");
                $outputBlock.text(currentText + char);
            }, animationDuration);
        }

        function startFallingEffect() {
            if (!isAnimating || animationId !== window.currentAnimationId) return;

            for (let i = 0; i < codeString.length; i++) {
                setTimeout(() => {
                    if (isAnimating && animationId === window.currentAnimationId) {
                        createFallingCharacter(codeString.charAt(i), i);
                    }
                }, i * 100);
            }
        }

        startFallingEffect();
    }


    function showCodeFinal(codeString) {
        isAnimating = false;
        var codeLines = codeString.split('\n');
        var container = $("#code-animation-container");
        container.empty();

        $.each(codeLines, function (index, line) {
            var $lineElem = $("<div class='word'>" + line + "</div>").css({
                "opacity": 1,
                "line-height": "1.5"
            });
            container.append($lineElem);
        });
    }

    $("#submit-answer").click(function () {
        let category = getCategory(currentIndex + 1);
        let snippet = codeSnippets[category][getCategoryIndex(currentIndex + 1)];
        snippet.submitted = true;
        isAnimating = false;
        showCodeFinal(snippet.code);
        $("#answer-box").hide();
        $("#submitted-message").text("Answer submitted successfully!").show();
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

        // Unless intermediate or hard is clicked, default to "easy".
        if (currentCategory !== "intermediate" && currentCategory !== "hard") {
            currentCategory = "easy";
        }

        // Add the active-category class to the current category button.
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
            if (i - 1 === currentIndex) {
                pageButton.addClass("active").attr("disabled", true);
            }
            pageButton.click((function(index) {
                return function() {
                    currentIndex = index - 1;
                    updateCode();
                };
            })(i));
            $("#pagination").append(pageButton);
        }
    }

    updateCode();
});
