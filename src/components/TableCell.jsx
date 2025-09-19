import React from "react";
import styles from "../styles/TableCell.module.css";
const TableCell = ({ key, title, price, image }) => {
  return (
    <div id={`${key}`} className={styles.tableBox}>
      <div className={styles.tableCell}>
        <img src={image} alt="product image" className={styles.img} />
        <div
          style={{ fontWeight: "bold", width: "200px", textAlign: "center" }}
        >
          {title}
        </div>
        <div style={{ fontSize: "1rem", fontWeight: "700" }}>
          Price is {price}$
        </div>
      </div>
    </div>
  );
};

export default TableCell;
