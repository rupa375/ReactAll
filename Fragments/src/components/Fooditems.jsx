import { useState } from "react";
import Item from "./Item";

const Fooditems = ({ items }) => {
let [activeItems,SetActiveItems]=useState([]);

let onBuyButton=(item,event)=>{
  let newItems=[...activeItems,item];
  SetActiveItems(newItems);
}
  return (
    <ul className="list-group">
      {items.map((item) => (
        <Item
         key={item} 
         fooditems={item}
         bought={activeItems.includes(item)}
        handleBuyButton={(event)=>{
          onBuyButton(item,event)
        }}>

        </Item >
      ))}
    </ul>
  );
};

export default Fooditems;
