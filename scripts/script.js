let expression = ''
let changingDenominator = false;
const operators = ['+', '/', '-', 'x']
const operatorBtns = document.querySelectorAll('.operator')
const numberBtns = document.querySelectorAll('.number')
const inputDisplay = document.querySelector('#display')
const clearBtn = document.querySelector('#clear')
const backBtn = document.querySelector('#back')
const percentBtn = document.querySelector('#percent')

const hasOperator = function (expr) {
    if (expr[0] === '-') {
        return /[+\-x/]/.test(expression.slice(1))
    }
    return /[+\-x/]/.test(expression)
}

const evaluate = function(evalEpression) {
    let result = ''
    const exprArr = evalEpression[0] === '-' ? evalEpression.slice(1).split(/([+\-x/])/) : evalEpression.split(/([+\-x/])/)
    console.log(exprArr.length)

    if (exprArr.length < 3 || exprArr[exprArr.length - 1] === '') {
        result = evalEpression[0] === '-' ? evalEpression.slice(0, 2) : evalEpression.slice(0, 1)
        console.log(result)
    } else {
        let firstNum = evalEpression[0] === '-' ? Number('-' + exprArr[0]) : Number(exprArr[0])
        let secondNum = Number(exprArr[2])
        let operator = exprArr[1]

        switch (operator) {
            case '+':
                result = firstNum + secondNum
                break
            case '-':
                result = firstNum - secondNum
                break
            case 'x':
                result = firstNum * secondNum
                break
            case '/':
                if (secondNum === 0) {
                    result = evalEpression.slice(0, evalEpression.indexOf('/') + 1)
                    changingDenominator = true
                    alert('The denominator should not be zero.')
                } else {
                    result = firstNum / secondNum
                }
                break
        }
    }
    expression = /\d\.\d{10,}/.test(result) ? Number(result).toFixed(9) : result.toString()
    inputDisplay.value = expression
}

numberBtns.forEach((button) => {
    button.addEventListener('click', (e) => {
        if (e.target.id === '.') {
            if (expression === '') expression += '0'
            const lastOperatorIndex = Math.max(
                expression.lastIndexOf('+'),
                expression.lastIndexOf('-'),
                expression.lastIndexOf('x'),
                expression.lastIndexOf('/')
            );
            const currentNumber = expression.slice(lastOperatorIndex + 1)
            if (currentNumber.includes('.')) {
                return
            }
        }

        if (e.target.id === '0' && expression === '0') {
            return
        }

        if (e.target.id === '+/-') {
            expression = expression[0] === '-' ? expression.slice(1) : '-' + expression
            inputDisplay.value = expression;
        } else {
            expression += e.target.id;
            inputDisplay.value = expression;
        }
    })
})

operatorBtns.forEach((button) => {
    button.addEventListener('click', (e) => {
        if (inputDisplay.value === "0") {
            alert("Please click a number.")
        } else {
            if (expression.slice([-1]) === '.') {
                alert('Invalid expression!')
                return
            }
            if (e.target.id === '=') {
                if (operators.includes(expression.slice([-1]))) {
                    alert('Invalid expression!')
                } else {
                    evaluate(expression)
                }
            } else {
                //if the expression has the operator already
                //evaluate and add the operator to the results
                if (hasOperator(expression)) {
                    evaluate(expression)
                    expression = changingDenominator ? expression : expression += e.target.id
                    changingDenominator = false
                    inputDisplay.value = expression;
                } else {
                    expression += e.target.id;
                    inputDisplay.value = expression;
                }
            } 
        }
    })
})

clearBtn.addEventListener('click', () => {
    inputDisplay.value = '0'
    expression = ''
})

backBtn.addEventListener('click', () => {
    expression = expression.slice(0, -1)
    inputDisplay.value = expression
})

percentBtn.addEventListener('click', () => {
    alert('To be implemented')
})