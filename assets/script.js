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





$(document).ready(function(){
    // Array of 10 Java code snippets.
    var codeSnippets = [
        {
            title: "Java Code 1: Prime Number Checker",
            code: `public class PrimeChecker {
      public static void main(String[] args) {
          int number = 29;
          boolean isPrime = true;
          for (int i = 2; i <= Math.sqrt(number); i++) {
              if (number % i == 0) {
                  isPrime = false;
                  break;
              }
          }
          System.out.println(number + (isPrime ? " is prime" : " is not prime"));
      }
  }`,
            submitted: false,
            userAnswer: ""
        },
        {
            title: "Java Code 2: Reverse a String",
            code: `public class ReverseString {
      public static void main(String[] args) {
          String input = "Hello";
          String reversed = new StringBuilder(input).reverse().toString();
          System.out.println("Reversed: " + reversed);
      }
  }`,
            submitted: false,
            userAnswer: ""
        },
        {
            title: "Java Code 3: Factorial Calculator",
            code: `public class Factorial {
      public static void main(String[] args) {
          int number = 5;
          int factorial = 1;
          for (int i = 1; i <= number; i++) {
              factorial *= i;
          }
          System.out.println("Factorial of " + number + " is " + factorial);
      }
  }`,
            submitted: false,
            userAnswer: ""
        },
        {
            title: "Java Code 4: Palindrome Checker",
            code: `public class Palindrome {
      public static void main(String[] args) {
          String str = "radar";
          String reversed = new StringBuilder(str).reverse().toString();
          if (str.equals(reversed)) {
              System.out.println(str + " is a palindrome.");
          } else {
              System.out.println(str + " is not a palindrome.");
          }
      }
  }`,
            submitted: false,
            userAnswer: ""
        },
        {
            title: "Java Code 5: Maximum in Array",
            code: `public class MaxInArray {
      public static void main(String[] args) {
          int[] numbers = {3, 5, 7, 2, 8};
          int max = numbers[0];
          for (int num : numbers) {
              if (num > max) {
                  max = num;
              }
          }
          System.out.println("Maximum number is " + max);
      }
  }`,
            submitted: false,
            userAnswer: ""
        }
    ];

    var currentIndex = 0;
    var rollbackTimers = []; // To store individual rollback timers for each problem


// Destroy the rollback timer when switching pages
    function destroyRollbackTimer() {
        if (rollbackTimers[currentIndex]) {
            clearTimeout(rollbackTimers[currentIndex]); // Destroy the previous timer
            rollbackTimers[currentIndex] = null; // Reset the timer entry for the current problem
        }
    }


    // Update the displayed code snippet and generate pagination
    function updateCode() {
        destroyRollbackTimer();

        $("#code-animation-container").stop(true, true).empty();
        $("#code-title").text(codeSnippets[currentIndex].title);
        $("#page-indicator").text("Page " + (currentIndex + 1) + " of " + codeSnippets.length);

        // If the problem has been submitted, show its final state
        if (codeSnippets[currentIndex].submitted) {
            showCodeFinal(codeSnippets[currentIndex].code);
        } else {
            animateCode(codeSnippets[currentIndex].code);
        }

        if (codeSnippets[currentIndex].submitted) {
            $("#answer-box").hide();
        } else {
            $("#user-answer").val("");
            $("#answer-box").show();
        }

        $("#prev").attr("disabled", currentIndex === 0);
        $("#next").attr("disabled", currentIndex === codeSnippets.length - 1);
        generatePagination();
    }

    // Animate the given code by splitting it into lines
    function animateCode(codeString) {
        var codeLines = codeString.split('\n');
        var container = $("#code-animation-container");
        container.empty();

        var spacing = 1; // Adjust vertical spacing
        var topOffset = 50; // Adjust top offset
        var delayBetween = 600; // Delay before showing next line
        var rollUpDelay = 2000; // Delay before rolling up lines
        var exitDelayBetween = 10000; // Delay between rolling up each line

        var lineElements = [];

        let expectedIndex = currentIndex; // Capture the current problem index

        // Step 1: Show each line sequentially
        $.each(codeLines, function(index, line) {
            var $lineElem = $("<div class='word'>" + line + "</div>");
            $lineElem.css({ top: -50, opacity: 0 }); // Start off-screen
            container.append($lineElem);
            lineElements.push($lineElem);

            setTimeout(function(){
                if (expectedIndex === currentIndex) { // Prevent animation if the user switched problems
                    $lineElem.animate({
                        top: topOffset + (index * spacing),
                        opacity: 1
                    }, 500);
                }
            }, delayBetween * index);
        });

        // Step 2: Wait and then roll up each line, but only if the user is still on the same problem
        setTimeout(function(){
            if (expectedIndex === currentIndex) {
                rollUpLines(lineElements);
            }
        }, delayBetween * codeLines.length + rollUpDelay);
    }



    function rollUpLines(lineElements) {
        var totalLines = lineElements.length;
        var rolledUpCount = 0; // Track how many lines have been rolled up
        var currentProblemIndex = currentIndex; // Capture the current problem index at the start

        $.each(lineElements, function(index, element) {
            setTimeout(function() {
                $(element).animate({
                    top: "-=50",
                    opacity: 0
                }, 500, function() {
                    $(element).remove(); // Remove after animation

                    rolledUpCount++; // Track rolled up lines

                    // When all lines are rolled up, restart the animation if still on the same problem
                    if (rolledUpCount === totalLines && currentIndex === currentProblemIndex) {
                        setTimeout(function() {
                            animateCode(codeSnippets[currentIndex].code);
                        }, 1500); // Delay before restarting animation
                    }
                });
            }, index * 500); // Stagger each line's roll-up
        });
    }

// Function to stop the animation, show the full code, and move to the next page or back to the first page if it's the last problem
    function stopAnimationAndGoToNextPage() {
        destroyRollbackTimer();
        $("#code-animation-container").stop(true, true).empty();   // Stop the animation and clear the container
        showCodeFinal(codeSnippets[currentIndex].code);   // Display the full code immediately without animation
        codeSnippets[currentIndex].submitted = true;  // Mark the problem as submitted

        // Hide the answer box and disable further inputs for the current page
        $("#answer-box").hide();

        // Update pagination buttons
        generatePagination();

        // Go to the next page (problem)
        if (currentIndex < codeSnippets.length - 1) {
            currentIndex++; // Move to the next problem
        } else {
            currentIndex = 0; // If it's the last problem, go back to the first problem
        }

        // Update the code and submit area for the new problem
        updateCode(); // Update the code display for the next page

        // Show the answer box again for the next problem
        $("#answer-box").show(); // Show the answer box after moving to the next problem
    }

// Function to be triggered when the submit button is clicked
    $("#submit-answer").click(function() {
        // Call the function to stop animation and move to the next page
        stopAnimationAndGoToNextPage();
    });

// Immediately display the final state of the code without animation
    function showCodeFinal(codeString) {
        var codeLines = codeString.split('\n');
        var container = $("#code-animation-container");
        container.empty();

        $.each(codeLines, function(index, line) {
            var $lineElem = $("<div class='word'>" + line + "</div>");
            var finalTop = 50 + (index * 1); // Adjust line spacing
            $lineElem.css({ top: finalTop, opacity: 1 });
            container.append($lineElem);
        });
    }

// Generate pagination buttons
    function generatePagination() {
        $("#pagination").empty();

        for (var i = 0; i < codeSnippets.length; i++) {
            var pageButton = $("<button>" + (i + 1) + "</button>");

            if (i === currentIndex) {
                pageButton.addClass("active"); // Add active class to the current page
                pageButton.attr("disabled", true); // Disable the current page button
            }

            (function(index) {
                pageButton.click(function () {
                    currentIndex = index;
                    updateCode();
                    generatePagination(); // Regenerate buttons to update active state
                });
            })(i);

            $("#pagination").append(pageButton);
        }
    }

// Update the displayed code snippet and generate pagination
    function updateCode() {
        destroyRollbackTimer();

        $("#code-animation-container").stop(true, true).empty();
        $("#code-title").text(codeSnippets[currentIndex].title);
        $("#page-indicator").text("Page " + (currentIndex + 1) + " of " + codeSnippets.length);

        // If the problem has been submitted, show its final state
        if (codeSnippets[currentIndex].submitted) {
            showCodeFinal(codeSnippets[currentIndex].code);
        } else {
            animateCode(codeSnippets[currentIndex].code);
        }

        if (codeSnippets[currentIndex].submitted) {
            $("#answer-box").hide();
        } else {
            $("#user-answer").val("");
            $("#answer-box").show(); // Show the answer box again for the next problem
        }

        $("#prev").attr("disabled", currentIndex === 0);
        $("#next").attr("disabled", currentIndex === codeSnippets.length - 1);
        generatePagination();
    }

    // Initialize with the first code snippet
    updateCode();
});
