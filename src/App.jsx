import Accordion from "./component/Accordion"

function App() {

  const items = [
      {
        title: "Javascript Basics",
        content: "Learn variables functions,and loops in Javascript"
      },
      {
        title: "React Basics",
        content: "Learn variables functions,and loops in Javascript"
      },
      {
        title: "Next Js Basics",
        content: "Learn variables functions,and loops in Javascript"
      },
      {
        title: "Javascript Basics",
        content: "Learn variables functions,and loops in Javascript"
      },
      {
        title: "Javascript Basics",
        content: "Learn variables functions,and loops in Javascript"
      },
    ];

  return (
    <>
      <Accordion items={items}/>
    </>
  )
}

export default App
