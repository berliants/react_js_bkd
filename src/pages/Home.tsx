import { useState, useEffect } from "react";
import { Link } from "react-router";
import api from "../api/axios";

const Home = (props) => {
  const [namaa, setNamaa] = useState('');
  const [email, setEmail] = useState('');
  
  const nama = [
    { id: 1, nama: "andi" },
    { id: 2, nama: "bambang" },
    { id: 3, nama: "udin" },
    { id: 4, nama: "ucok" },
    { id: 5, nama: "reza" },
  ];

  const klik = () => {
    alert("Hello React");
  };
  
  const isLogin = true;

  // const Umurr = ({umur}) => umur
  
  useEffect(() => {
    setNamaa('anton');
    setEmail('budi@gmail.com');

  }, [])
  return (
    <>
      

      <ul>
        {nama.map((datas) => (
          <li key={datas.id}>{datas.nama}</li>
        ))}
      </ul>
      <button type="button" onClick={() => klik()}>
        Tampilkan alert!
      </button>
      <hr />

      {isLogin ? <span>Sudah Login</span> : <span>Belum Login</span>}

      <p>Nama : {namaa}</p>
      <p>Email: {email}</p>
      <p>{props.umur}</p>

    </>

  );
};

export default Home;
