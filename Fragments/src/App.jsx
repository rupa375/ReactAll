import Errormessage from "./components/Errormessage";
import Fooditems from "./components/Fooditems";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Container from "./components/Container";
import FoodInput from "./components/FoodInput";
import { useState } from "react";

function App() {
  let[textToShow,setTextState]=useState();
  let [ fooditems,  setFooditems] = useState([]);

  console.log(`current value of textState: ${textToShow}`);

  const onKeyDown= (event) => {
    if(event.key==='Enter'){
      let newFoodItem=event.target.value;
      //if we refresh the page all data will be lost
       event.target.value="";
       //spred operator use krke hum add kr rhe h 
      let newItems=[...fooditems,newFoodItem];
      //fir hum usme se state update kr rhe h
      setFooditems(newItems);
     

    }
    // console.log(event);
    // setTextState(event.target.value);   // ✅ correct way to update state
  };

  return (
    <>
      <Container>
        <h1 className="food-heading">Health food</h1>
      </Container>

     

      <FoodInput handleKeyDown={onKeyDown} />

      <Container>
        <Errormessage items={fooditems} />
        <Fooditems items={fooditems} />
      </Container>
      {/* <Container>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt, similique.</p>
      </Container> */}
    </>
  );
}

export default App;
