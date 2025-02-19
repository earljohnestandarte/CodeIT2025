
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
    var isAnimating = true; // Control variable for animation loop

    function updateCode() {
        $("#code-animation-container").empty();
        $("#code-title").text(codeSnippets[currentIndex].title);
        $("#page-indicator").text("Page " + (currentIndex + 1) + " of " + codeSnippets.length);

        isAnimating = !codeSnippets[currentIndex].submitted; // Only animate if not submitted

        if (codeSnippets[currentIndex].submitted) {
            showCodeFinal(codeSnippets[currentIndex].code);
            $("#answer-box").hide();
        } else {
            animateCode(codeSnippets[currentIndex].code);
            $("#user-answer").val("");
            $("#answer-box").show();
        }

        $("#prev").attr("disabled", currentIndex === 0);
        $("#next").attr("disabled", currentIndex === codeSnippets.length - 1);
        generatePagination();
    }

    function animateCode(codeString) {
        isAnimating = true; // Ensure animation starts
        $("#code-animation-container").empty(); // Clear previous content

        var container = $("#code-animation-container");
        var $codeBlock = $("<pre></pre>").addClass("typewriter");
        container.append($codeBlock);

        var i = 0;
        var typingSpeed = Math.max(5, 100 - codeString.length * 0.8);

        function typeWriter() {
            if (!isAnimating || currentIndex !== codeSnippets.findIndex(snippet => snippet.code === codeString)) return;

            if (i < codeString.length) {
                let char = codeString.charAt(i);
                $codeBlock.append(char);
                i++;
                setTimeout(typeWriter, typingSpeed);
            } else {
                setTimeout(typeWriterDelete, 2000);
            }
        }

        function typeWriterDelete() {
            if (!isAnimating || currentIndex !== codeSnippets.findIndex(snippet => snippet.code === codeString)) return;

            let text = $codeBlock.text();
            if (text.length > 0) {
                text = text.slice(0, -1);
                $codeBlock.text(text);
                setTimeout(typeWriterDelete, typingSpeed);
            } else {
                setTimeout(() => animateCode(codeString), 1000);
            }
        }

        typeWriter();
    }



    // function rollUpLines(lineElements) {
    //     if (!isAnimating) return; // Stop animation if submission happened

    //     $.each(lineElements, function(index, element) {
    //         setTimeout(function() {
    //             if (!isAnimating) return;

    //             $(element).animate({ top: "-=50", opacity: 0 }, 500, function() {
    //                 $(element).remove();
    //                 if (index === lineElements.length - 1 && isAnimating) {
    //                     setTimeout(function() {
    //                         animateCode(codeSnippets[currentIndex].code);
    //                     }, 1500);
    //                 }
    //             });
    //         }, index * 500);
    //     });
    // }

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

    function generatePagination() {
        $("#pagination").empty();
        for (var i = 0; i < codeSnippets.length; i++) {
            var pageButton = $("<button>" + (i + 1) + "</button>");
            if (i === currentIndex) {
                pageButton.addClass("active").attr("disabled", true);
            }
            pageButton.click((function(index) {
                return function() {
                    currentIndex = index;
                    isAnimating = !codeSnippets[currentIndex].submitted; // Restart animation if not submitted
                    updateCode();
                };
            })(i));
            $("#pagination").append(pageButton);
        }
    }

    updateCode();
});