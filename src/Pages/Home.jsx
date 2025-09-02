import { useState } from "react";

const Home = () => {
  let [input, setInput] = useState();
  let [tasks, setTasks] = useState([]);
  let [chkUpd, setChkUpd] = useState(false);
  let [indexToRemove ,setIndexToRemove]=useState()

  let [expense, setExpense]=useState();

  function btn() {
    if (input === "") {
      alert("Enter something to add a new task.");
    } else {
      // const tasksCopy = [...tasks];
      // tasksCopy.push(input)
      // setTasks(tasksCopy)
      setTasks((prevState) => [...prevState, input]);
      setInput("");
    }
  }
  function updBtn() {
    const tasksCopy = [...tasks];
    let newTasks= tasksCopy.map((task,index)=>{
        if(index === indexToRemove){
            return input
        }
        return task 
    })

    tasksCopy.push(newTasks)
    setTasks(newTasks)

      setInput("");
      setChkUpd(false);
      setIndexToRemove("")
  }

  function del(clickedIndex) {
    setTasks((prevItems) =>prevItems.filter((item, idx) => idx !== clickedIndex)
    );
  }

  function upd(selectedIndex) {
    let UpdTask = [...tasks];
    const filteredUpdTask = UpdTask.filter((item, idx) => idx == selectedIndex);
    setInput(...filteredUpdTask);
    setChkUpd(true);
    setIndexToRemove(selectedIndex);
  }
  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-700 h-[100vh] w-full flex flex-col items-center justify-center">
      <div className="h-80 w-120 bg-white mb-10 rounded-2xl">
        <h1 className="flex text-blue-950 font-bold text-3xl ml-5 mt-10 ">
          ToDo List<img className="h-8 ml-2" src="/src/assets/icon.png" alt=""></img>
        </h1>

        <div className="relative flex justify-center">
          <input
            type="text"
            value={input}
            id="inputitem"
            className="mt-5 h-12 w-100 text-3xl font-bold pl-5 text-white rounded-full outline-0 border-gray-300 shadow-sm sm:text-sm bg-gray-300"
            onChange={(e) => setInput(e.target.value)}
          />

          <span className="absolute mt-5 ml-70 w-8">
            {chkUpd === true ? 
              <button
                type="button"
                aria-label="Submit"
                className="rounded-full text-white bg-orange-500 h-12 w-20 transition-colors "
                onClick={updBtn}
              >
                UPDATE
              </button>
             : 
              <button
                type="button"
                aria-label="Submit"
                className="rounded-full text-white bg-orange-500 h-12 w-20 transition-colors "
                onClick={btn}
              >
                ADD
              </button>
            }
          </span>
        </div>
        <ul className="flex flex-col-reverse items-center">
          {tasks.map((task, index) => (
            <li
              className="mt-2  h-8 flex items-center justify-between bg-amber-100 w-50  rounded-2xl"
              key={index}
            >
              <span className=" pl-2 text">{task}</span>
              <div className="flex">
                <button
                  onClick={(e) => del(index)}
                  className=" bg-white  h-6 w-6 rounded-2xl cursor-pointer"
                >
                  X
                </button>

                <button
                  onClick={(e) => upd(index)}
                  className=" bg-white h-6 w-6 flex items-center justify-center rounded-full mr-2 cursor-pointer"
                >
                  <img className="h-4" src="/src/assets/draw.png" alt="" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>




      
    </div>
  );
};
export default Home;
