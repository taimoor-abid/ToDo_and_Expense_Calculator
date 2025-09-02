import { useState, useEffect } from "react";

const Expense = () => {
  let [input, setInput] = useState();
  let [inputNum, setInputNum] = useState();
  let [tasks, setTasks] = useState([]);
  const [totalExpense, setTotalExpense] = useState(0);
  const [totalIncome, setTotalIncome] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setTotal(totalIncome - totalExpense);
  }, [input]);

  function addBtn() {
    if (input === "") {
      alert("Enter something to add a new task.");
     
    } else {
      setTasks((prevState) => [
        ...prevState,
        { id: new Date(), text: input, value: inputNum, type: "income" },
      ]);
      setInput("");
      let newNum = totalIncome + inputNum;
      setTotalIncome(newNum);
      setInputNum("");
    }
  }

  function subBtn() {
    if (input === "") {
      alert("Enter something to add a new task.");
    } else {
      setTasks((prevState) => [
        ...prevState,
        { id: new Date(), text: input, value: inputNum, type: "expense" },
      ]);
      setInput("");
      let newNum = totalExpense + inputNum;
      setTotalExpense(newNum);
      setInputNum("");
      setTotal(totalIncome - totalExpense);
    }
  }

  function del(clickedId) {
    const newTask = tasks.find((items) => items.id == clickedId);
    if (newTask.type == "income") {
      setTotalIncome(totalIncome - newTask.value);
      setTasks((prevItems) =>
        prevItems.filter((items) => items.id !== clickedId)
      );
    } else {
      setTotalExpense(totalExpense - newTask.value);
      setTasks((prevItems) =>
        prevItems.filter((items) => items.id !== clickedId)
      );
    }
  }

  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-700 h-[100vh] w-full flex flex-col items-center pt-10">
      <div className="h-150 w-120 bg-white rounded-2xl">
        <h1 className="flex text-blue-950 font-bold text-3xl ml-5 mt-10 ">
          Expense Calculator
        </h1>
        <h3 className="flex text-blue-950 font-bold text-xl ml-5 mt-1 ">
          Total= {total}
        </h3>
        <div className="flex justify-between mx-5">
          <h1 className="flex text-green-800 font-bold text-xl mt-10 ">
            Income {totalIncome}
          </h1>
          <h1 className="flex text-red-800 font-bold text-xl mt-10 ">
            Expense {totalExpense}
          </h1>
        </div>
        <div className="relative flex justify-center">
          <div className="flex flex-col justify-center">
            <input
              type="text"
              value={input}
              id="inputitem"
              placeholder="Item Name"
              className="mt-5 h-12 w-100 text-8xl text-center font-bold  text-white rounded-full outline-0 border-gray-300 shadow-sm sm:text-sm bg-gray-300"
              onChange={(e) => setInput(e.target.value)}
            />
            <input
              type="number"
              value={inputNum}
              id="inputitem"
              placeholder="Item value"
              className="mt-5 h-12 w-100 text-8xl text-center font-bold  text-white rounded-full outline-0 border-gray-300 shadow-sm sm:text-sm bg-gray-300"
              onChange={(e) => setInputNum(Number(e.target.value))}
            />
          </div>
          <div className="flex justify-between absolute mt-40 w-100">
            <button
              type="button"
              aria-label="Submit"
              className="flex cursor-pointer rounded-full text-white bg-green-800 h-12 
              text-3xl items-center pb-1 justify-center w-20 transition-colors "
              onClick={addBtn}
            >
              +
            </button>

            <button
              type="button"
              aria-label="Submit"
              className="rounded-full cursor-pointer text-white bg-red-800 h-12 w-20 text-3xl transition-colors flex items-center pb-1 justify-center"
              onClick={subBtn}
            >
              -
            </button>
          </div>
        </div>
        <div>
          <ul className="flex flex-col-reverse items-center mt-20">
            {tasks.map((task) => (
              <li
                className="mt-2  h-8 flex items-center justify-between bg-amber-100 w-50  rounded-2xl"
                key={task.id}
              >
                <div>
                  <span className="pl-2">{task.text}</span>
                  <span className="pl-2">{task.value}</span>
                </div>
                <div className="flex">
                  <button
                    onClick={(e) => del(task.id)}
                    className=" bg-white mr-1  h-6 w-6 rounded-2xl cursor-pointer"
                  >
                    X
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
export default Expense;
