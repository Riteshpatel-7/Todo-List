import iconCross from "/assets/icon-cross.svg";

export default function List({ todoList, setTodoList }) {
  return (
    <>
      <div
        id="list"
        className="max-h-[362px] overflow-auto flex flex-col rounded-t-md shadow-2xl shadow-[#00000018] mt-8"
      >
        {todoList.length ? (
          todoList.map((ele) => (
            <div
              key={ele.id}
              id={ele.id}
              className={`p-4 border-b-2 border-[#a9a9a965] flex text-[1.1rem] transition-all ${ele.display}`}
            >
              <div className="w-[10%]">
                {ele.isCompleted ? (
                  <div
                    onClick={(e) => {
                      setTodoList((prev) =>
                        prev.map((ele) =>
                          ele.id === e.target.parentElement.parentElement.id
                            ? { ...ele, isCompleted: false }
                            : ele
                        )
                      );
                    }}
                    className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 via-indigo-500 to-purple-500 flex items-center justify-center"
                  >
                    <svg
                      className="w-4 h-4 text-white cursor-pointer"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      onClick={(e) => {
                        e.stopPropagation();
                        setTodoList((prev) =>
                          prev.map((ele) =>
                            ele.id ===
                            e.target.parentElement.parentElement.parentElement
                              .id
                              ? { ...ele, isCompleted: false }
                              : ele
                          )
                        );
                      }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                ) : (
                  <div
                    onClick={(e) => {
                      setTodoList((prev) =>
                        prev.map((ele) =>
                          ele.id === e.target.parentElement.parentElement.id
                            ? { ...ele, isCompleted: true }
                            : ele
                        )
                      );
                    }}
                    className="w-6 h-6 rounded-full border border-gray-400 cursor-pointer"
                  ></div>
                )}
              </div>
              <div
                onMouseEnter={(e) => {
                  e.target.children[1].classList.remove("sm:hidden");
                }}
                onMouseLeave={(e) => {
                  e.target.children[1].classList.add("sm:hidden");
                }}
                className={`w-[90%] flex justify-between items-center ${
                  ele.isCompleted ? "line-through" : ""
                }`}
              >
                <div>{ele.title}</div>
                <img
                  onClick={(e) => {
                    setTodoList(
                      todoList.filter(
                        (ele) =>
                          ele.id != e.target.parentElement.parentElement.id
                      )
                    );
                  }}
                  src={iconCross}
                  alt="cross"
                  className="sm:hidden"
                />
              </div>
            </div>
          ))
        ) : (
          <div className="text-center p-4">
            No tasks yet. Add your first one!
          </div>
        )}
      </div>
      <div className="filter rounded-b-md flex justify-between p-4 font-bold">
        <div className="w-[100%] opacity-50">
          {`${todoList.reduce((accumulator, currentValue) => {
            if (!currentValue.isCompleted) return accumulator + 1;
            return accumulator;
          }, 0)}`}{" "}
          tasks left
        </div>
        <div className="w-[110%] hidden md:block">
          <div className=" justify-between flex">
            <div
              onClick={() => {
                setTodoList((prev) =>
                  prev.map((ele) => ({ ...ele, display: "block" }))
                );
              }}
              className=" opacity-50 hover:opacity-100 cursor-pointer"
            >
              All
            </div>
            <div
              onClick={() => {
                setTodoList((prev) =>
                  prev.map((ele) =>
                    ele.isCompleted
                      ? { ...ele, display: "hidden" }
                      : { ...ele, display: "block" }
                  )
                );
              }}
              className=" opacity-50 hover:opacity-100 cursor-pointer"
            >
              Active
            </div>
            <div
              onClick={() => {
                setTodoList((prev) =>
                  prev.map((ele) =>
                    !ele.isCompleted
                      ? { ...ele, display: "hidden" }
                      : { ...ele, display: "block" }
                  )
                );
              }}
              className=" opacity-50 hover:opacity-100 cursor-pointer"
            >
              Completed
            </div>
          </div>
        </div>
        <div
          onClick={() => {
            setTodoList((prev) =>
              prev.filter((ele) => (ele.isCompleted ? false : true))
            );
          }}
          className="w-[100%] text-right opacity-50 hover:opacity-100 cursor-pointer"
        >
          Clear Completed
        </div>
      </div>
      <div className="filter shadow-xl shadow-[#0000000f] p-2 font-bold rounded-md mt-8 overflow-hidden flex justify-evenly md:hidden">
        <div
          onClick={() => {
            setTodoList((prev) =>
              prev.map((ele) => ({ ...ele, display: "block" }))
            );
          }}
          className=" opacity-50 hover:opacity-100 cursor-pointer"
        >
          All
        </div>
        <div 
         onClick={() => {
                setTodoList((prev) =>
                  prev.map((ele) =>
                    ele.isCompleted
                      ? { ...ele, display: "hidden" }
                      : { ...ele, display: "block" }
                  )
                );
              }}
        className=" opacity-50 hover:opacity-100 cursor-pointer">
          Active
        </div>
        <div 
        onClick={() => {
                setTodoList((prev) =>
                  prev.map((ele) =>
                    !ele.isCompleted
                      ? { ...ele, display: "hidden" }
                      : { ...ele, display: "block" }
                  )
                );
              }}
        className=" opacity-50 hover:opacity-100 cursor-pointer">
          Completed
        </div>
      </div>
    </>
  );
}
