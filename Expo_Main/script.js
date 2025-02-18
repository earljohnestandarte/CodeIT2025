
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
        title: "Java Code 1: Hello World",
        code: `public class HelloWorld {
      public static void main(String[] args) {
          System.out.println("Hello World");
      }
  }`,
        submitted: false,
        userAnswer: ""
      },
      {
        title: "Java Code 2: Prime Number Checker",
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
        title: "Java Code 3: Reverse a String",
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
        title: "Java Code 4: Factorial Calculator",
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
        title: "Java Code 5: Palindrome Checker",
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
        title: "Java Code 6: Maximum in Array",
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
      },
      {
        title: "Java Code 7: Bubble Sort",
        code: `public class BubbleSort {
      public static void main(String[] args) {
          int[] arr = {5, 1, 4, 2, 8};
          int n = arr.length;
          for (int i = 0; i < n - 1; i++) {
              for (int j = 0; j < n - i - 1; j++) {
                  if (arr[j] > arr[j + 1]) {
                      int temp = arr[j];
                      arr[j] = arr[j + 1];
                      arr[j + 1] = temp;
                  }
              }
          }
          System.out.println("Sorted array:");
          for (int num : arr) {
              System.out.print(num + " ");
          }
      }
  }`,
        submitted: false,
        userAnswer: ""
      },
      {
        title: "Java Code 8: Fibonacci Series",
        code: `public class Fibonacci {
      public static void main(String[] args) {
          int n = 10;
          int a = 0, b = 1;
          System.out.print(a + " " + b);
          for (int i = 2; i < n; i++) {
              int next = a + b;
              System.out.print(" " + next);
              a = b;
              b = next;
          }
      }
  }`,
        submitted: false,
        userAnswer: ""
      },
      {
        title: "Java Code 9: Binary Search",
        code: `public class BinarySearch {
      public static void main(String[] args) {
          int[] arr = {1, 3, 5, 7, 9};
          int target = 5;
          int left = 0, right = arr.length - 1;
          boolean found = false;
          while (left <= right) {
              int mid = (left + right) / 2;
              if (arr[mid] == target) {
                  found = true;
                  break;
              } else if (arr[mid] < target) {
                  left = mid + 1;
              } else {
                  right = mid - 1;
              }
          }
          System.out.println(target + (found ? " found" : " not found"));
      }
  }`,
        submitted: false,
        userAnswer: ""
      },
      {
        title: "Java Code 10: Simple Calculator",
        code: `import java.util.Scanner;
  public class Calculator {
      public static void main(String[] args) {
          Scanner scanner = new Scanner(System.in);
          System.out.print("Enter first number: ");
          double a = scanner.nextDouble();
          System.out.print("Enter second number: ");
          double b = scanner.nextDouble();
          System.out.print("Enter an operator (+, -, *, /): ");
          char op = scanner.next().charAt(0);
          double result = 0;
          switch (op) {
              case '+': result = a + b; break;
              case '-': result = a - b; break;
              case '*': result = a * b; break;
              case '/': result = a / b; break;
              default: System.out.println("Invalid operator");
          }
          System.out.println("Result: " + result);
          scanner.close();
      }
  }`,
        submitted: false,
        userAnswer: ""
      }
    ];
    
    var currentIndex = 0;
    
    // Timing and animation settings for the code lines.
    var delayBetween = 1000;      // Delay before each line falls.
    var animationDuration = 2000; // Duration for each line to fall.
    var topOffset = 5;           // Starting offset from the top of the animation container.
    var spacing = 0;             // Vertical spacing between lines.
    var exitDelayBetween = 500;   // Delay between each line's exit animation.
    
    // Update the displayed code snippet and generate pagination.
    function updateCode() {
      $("#code-animation-container").stop(true, true).empty();
      $("#code-title").text(codeSnippets[currentIndex].title);
      $("#page-indicator").text("Page " + (currentIndex + 1) + " of " + codeSnippets.length);
      
      // If the problem has been submitted, show its final state;
      // otherwise, animate it (which resets the roll-up timer).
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
    
    // Animate the given code by splitting it into lines.
    function animateCode(codeString) {
      var codeLines = codeString.split('\n');
      var container = $("#code-animation-container");
      container.empty();
  
      var spacing = 1; // Adjust vertical spacing
      var topOffset = 50; // Adjust top offset
      var delayBetween = 600; // Delay before showing next line
      var rollUpDelay = 2000; // Delay before rolling up lines
      var exitDelayBetween = 500; // Delay between rolling up each line
  
      var lineElements = [];
  
      // Step 1: Show each line sequentially
      $.each(codeLines, function(index, line) {
          var $lineElem = $("<div class='word'>" + line + "</div>");
          $lineElem.css({ top: -50, opacity: 0 }); // Start off-screen
          container.append($lineElem);
          lineElements.push($lineElem); // Store for later roll-up
  
          setTimeout(function(){
              $lineElem.animate({
                  top: topOffset + (index * spacing),
                  opacity: 1
              }, 500);
          }, delayBetween * index);
      });
  
      // Step 2: Wait and then roll up each line in FIFO order
      setTimeout(function(){
          rollUpLines(lineElements);
      }, delayBetween * codeLines.length + rollUpDelay);
  }
    
    
    
    // Roll up each line sequentially.
    function rollUpLines(lineElements) {
      $.each(lineElements, function(index, element) {
          setTimeout(function() {
              $(element).animate({
                  top: "-=50",
                  opacity: 0
              }, 500, function(){
                  $(element).remove(); // Remove after animation
                  if (index === lineElements.length - 1) {
                      setTimeout(() => animateCode(codeSnippets[currentIndex].code), 1000); // Restart animation after last line
                  }
              });
          }, index * 500);
      });
  }
  
  

    // Immediately display the final state of the code without animation.
    function showCodeFinal(codeString) {
      var codeLines = codeString.split('\n');
      var container = $("#code-animation-container");
      container.empty();
      $.each(codeLines, function(index, line) {
        var $lineElem = $("<div class='word'>" + line + "</div>");
        var finalTop = topOffset + (index * spacing);
        $lineElem.css({ top: finalTop, opacity: 1 });
        container.append($lineElem);
      });
    }
    
    // Generate pagination buttons.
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
    
    
    // Navigation handlers.
    // $("#prev").click(function(){
    //   if (currentIndex > 0) {
    //     currentIndex--;
    //     updateCode();
    //   }
    // });
    
    // $("#next").click(function(){
    //   if (currentIndex < codeSnippets.length - 1) {
    //     currentIndex++;
    //     updateCode();
    //   }
    // });
    
    // Handle answer submission.
    $("#submit-answer").click(function(){
      var answer = $("#user-answer").val();
      codeSnippets[currentIndex].userAnswer = answer;
      codeSnippets[currentIndex].submitted = true;
      $("#answer-box").hide();
      generatePagination();
    });
    
    // Initialize with the first code snippet.
    updateCode();
  });
  