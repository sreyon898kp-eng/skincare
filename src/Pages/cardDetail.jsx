import React from 'react'


import { useParams } from 'react-router-dom';

function CardDetail() {
  const Products = [
    {
      id: 1,
      img: "https://i.pinimg.com/736x/58/23/1e/58231e31b0745bfdab9ced37bd2aa5b1.jpg",
      price: 10,
      title: "I love u ",
    },
    {
      id: 2,
      img: "https://i.pinimg.com/736x/67/56/91/675691d73579e4fad0f10c9069a739aa.jpg",
      price: 10,
      title: "I love u ",
    },
    {
      id: 3,
      img: "https://i.pinimg.com/1200x/94/09/36/9409363677655a4539a7c0eed17c0d92.jpg",
      price: 10,
      title: "I love u ",
    },
    {
      id: 4,
      img: "https://i.pinimg.com/736x/86/69/63/866963c5c736015e9af65f0e459db126.jpg",
      price: 10,
      title: "I love u ",
    },
    {
      id: 5,
      img: "https://i.pinimg.com/736x/f2/14/4f/f2144fc89149ef07aa2646c1ca0bf21f.jpg",
      price: 10,
      title: "I love u ",
    },
    {
      id: 6,
      img: "https://i.pinimg.com/1200x/47/37/07/473707afc224bfd8803b4bacbf6fcc6d.jpg",
      price: 10,
      title: "I love u ",
    },
    {
      id: 7,
      img: "https://i.pinimg.com/736x/0f/74/57/0f7457cf2cdeac5dd2a0e9dcc85ac1b8.jpg",
      price: 10,
      title: "I love u ",
    },
    {
      id: 8,
      img: "https://i.pinimg.com/1200x/00/57/77/00577765905376efc72bb382fa304fe0.jpg",
      price: 10,
      title: "I love u ",
    },
  ];

  const { id } = useParams(); // url
  const pro = Products.find((value) => value.id === parseInt(id));

  return (
    <div>
      <div className="w-1/4 bg-blue-300 rounded-[10px] h-[500px]">
        <img
          className="w-full h-3/4 rounded-t-[10px]"
          src={pro.img}
          alt={pro.title}
        />

        <div className="w-full h-1/4 bg-gray-400 rounded-b-[10px] p-2 flex justify-center items-center flex-col">
          <h1 className="text-4xl ">{pro.price}$</h1>
          <p>{pro.title}</p>
        </div>
      </div>
    </div>
  );
  


















  
}

export default CardDetail;
