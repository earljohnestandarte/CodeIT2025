export const codeSnippets = [
  {
      title: "Java Code 1: Prime Number Checker",
      id: 1,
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
      id: 2,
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
      id: 3,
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
      id: 4,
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
      id: 5,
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