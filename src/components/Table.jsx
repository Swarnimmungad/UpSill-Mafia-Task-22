import TableCell from "./TableCell";
import styles from "../styles/Table.module.css";
import useFetch from "../hooks/useFetch";
import { RingLoader } from "react-spinners";
import Image from "../assets/DefaultImage.jpg";
const Table = () => {
  const { data, isLoading, error } = useFetch();

  if (isLoading)
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          position: "absolute",
          left: "50%",
          top: "45%",
          transform: "translate(-50%, -50%)",
        }}
      >
        <RingLoader color="#36d7b7" />
        <p style={{ marginTop: "10px" }}>Loading...</p>
      </div>
    );

  if (error) return <p>Error: {error}</p>;

  return (
    <div className={styles.table}>
      {data.map((eachData) => (
        <TableCell
          key={eachData.id}
          title={eachData.title || "Product"}
          price={eachData.price}
          image={eachData.images?.[0] || Image}
        />
      ))}
    </div>
  );
};

export default Table;
