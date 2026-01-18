import styles from "./Item.module.css";

const Item = ({ fooditems,bought,handleBuyButton}) => {

  
  return (
    <li className={`${styles["kg-Item"]} list-group-item ${bought && "active"}`}>
      <span className={styles["kg-span"]}>{fooditems}</span>
      <button className={`${styles.button} btn btn-info` }
      onClick={handleBuyButton}
      >buy</button>
    </li>
  );
};

export default Item;
