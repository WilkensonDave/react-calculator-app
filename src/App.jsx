import { useState } from "react";
import style from "./App.module.css";
import { evaluate } from "mathjs";

function App() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("0");
  const [isResult, setIsResult] = useState(false);

  function handleClick(value) {
    setExpression((prev) => {
      return prev + value;
    });
    setIsResult(false);
  }

  // function Calculate(num1, num2, operator) {
  //   let answer;
  //   if (operator === "+") {
  //     answer = Number(num1) + Number(num2);
  //   } else if (operator === "%") {
  //     answer = Number(num1) % Number(num2);
  //   } else if (operator === "*") {
  //     answer = Number(num1) * Number(num2);
  //   } else if (operator === "-") {
  //     answer = Number(num1) - Number(num2);
  //   } else if (operator === "/") {
  //     answer = Number(num1) / Number(num2);
  //   }

  //   setExpression(`${num1} ${operator} ${num2} =`);
  //   setResult(answer);
  //   setIsResult(true);
  // }

  function handleNewFormCalculation() {
    try {
      const answer = evaluate(expression);
      if (!Number.isFinite(answer)) {
        setIsResult("Invalid Calculation");
        return;
      }
      setExpression(`${expression}=`);
      setResult(answer);
      setIsResult(true);
    } catch (error) {
      setResult("Invalid Calculation");
    }
  }
  // function handleCalculation() {
  //   if (expression.includes("+")) {
  //     const numbers = expression.split("+");
  //     const firstNumber = Number(numbers[0]);
  //     const secondNumber = Number(numbers[1]);
  //     Calculate(firstNumber, secondNumber, "+");
  //   }

  //   if (expression.includes("%")) {
  //     const numbers = expression.split("%");
  //     const firstNumber = Number(numbers[0]);
  //     const secondNumber = Number(numbers[1]);
  //     Calculate(firstNumber, secondNumber, "%");
  //   }

  //   if (expression.includes("*")) {
  //     const numbers = expression.split("*");
  //     const firstNumber = Number(numbers[0]);
  //     const secondNumber = Number(numbers[1]);
  //     Calculate(firstNumber, secondNumber, "*");
  //   }
  //   if (expression.includes("-")) {
  //     const numbers = expression.split("-");
  //     const firstNumber = Number(numbers[0]);
  //     const secondNumber = Number(numbers[1]);
  //     Calculate(firstNumber, secondNumber, "-");
  //   }
  //   if (expression.includes("/")) {
  //     const numbers = expression.split("/");
  //     const firstNumber = Number(numbers[0]);
  //     const secondNumber = Number(numbers[1]);
  //     Calculate(firstNumber, secondNumber, "/");
  //   }
  // }

  function handleClear() {
    setExpression("");
    setResult("0");
    setIsResult(false);
  }
  function handleDelete() {
    setExpression((prev) => prev.slice(0, -1));
  }

  return (
    <div className={style.container}>
      <h1>Calculator APP</h1>
      <div className={style.display}>
        <input type="text" value={expression} readOnly />
        <p>{result}</p>
      </div>
      <div className={style.buttonEl}>
        <button className={style.clearButton} onClick={handleClear}>
          Clear
        </button>
        <button
          className={style.deleteButton}
          onClick={handleDelete}
          disabled={isResult}
        >
          Delete
        </button>
        <button onClick={() => handleClick("%")}>%</button>
        <button onClick={() => handleClick("/")}>/</button>
        <button onClick={() => handleClick("7")}>7</button>
        <button onClick={() => handleClick("8")}>8</button>
        <button onClick={() => handleClick("9")}>9</button>
        <button onClick={() => handleClick("*")}>*</button>
        <button onClick={() => handleClick("4")}>4</button>
        <button onClick={() => handleClick("5")}>5</button>
        <button onClick={() => handleClick("6")}>6</button>
        <button onClick={() => handleClick("-")}>-</button>
        <button onClick={() => handleClick("1")}>1</button>
        <button onClick={() => handleClick("2")}>2</button>
        <button onClick={() => handleClick("3")}>3</button>
        <button onClick={() => handleClick("+")}>+</button>
        <button onClick={() => handleClick("0")}>0</button>
        <button onClick={() => handleClick(".")}>.</button>
        <button
          className={style.equalButton}
          onClick={handleNewFormCalculation}
        >
          =
        </button>
      </div>
    </div>
  );
}

export default App;
