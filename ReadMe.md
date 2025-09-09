# Basic Calculator
A basic calculator which can perform basic functions such as addition, subtraction, multiplication and division on whole or floating point numbers. It can negate the number, delete the current entered number or operator. It can clear the expression or reset expression and it does not allow zero division.

## Pseudocode:
1. Initialize an expression to an empty string
2. Get first number
    1. Concatenate first number to the expression
    2. Display the expression
3. Get an operator
    1. If the operator is equal sign `=`
        1. Evaluate the expression from step 5
    2. Else 
        1. Concatenate the operator to the expression
        2. Display the expression
4. Get second number
    1. Concatenate the second number to the expression
5. Get the next operator
    1. Set the results to empty string
    2. Evaluate the expression eg `2 + 3` or a single number and get an operator, first number and second number
    3. If the user has just entered the first number
        1. Set the result to the current expression
    4. Else
        1. If operator is `+` set result to the results of first number plus second number
        2. If operator is `-` set result to the results of  first number minus second number
        3. If operator is `x` set result to the results of  first number multiply by second number
        4. If operator is `\` set result to the results of  first number divide by second number
6. Set the expression to the result
7. Display the expression.

Go ahead and calculate [here](https://ndosie.github.io/basic-calculator/).