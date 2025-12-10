//Components/Card.jsx

import React from "react";
import { useNavigate } from "react-router";

export default function Card() {
  const navigation = useNavigate();

  const Products = [
    {
      id: 1,
      img: "https://i.pinimg.com/736x/f7/f7/7c/f7f77c030918f59d6d6c273acf254ada.jpg",
      price: 10,
      title: "I love u",
    },
    {
      id: 2,
      img: "https://i.pinimg.com/736x/ed/f6/8b/edf68b5062fe6e6964eb0320ca4409ca.jpg",
      price: 10,
      title: "I love u",
    },
    {
      id: 3,
      img: "https://i.pinimg.com/736x/f3/bf/51/f3bf518cf4ebbcccacd7cbefe1386d03.jpg",
      price: 10,
      title: "I love u",
    },
    {
      id: 4,
      img: "https://i.pinimg.com/1200x/7b/9d/73/7b9d73ab8654cbc21da89f7187d2c181.jpg",
      price: 10,
      title: "I love u",
    },
    {
      id: 5,
      img: "https://i.pinimg.com/1200x/57/6e/e2/576ee2922454bb47e1dffaebbeab3dcd.jpg",
      price: 10,
      title: "I love u",
    },
    {
      id: 6,
      img: "https://i.pinimg.com/736x/30/d9/be/30d9be9cdc291cf44cfa6a9b85f52532.jpg",
      price: 10,
      title: "I love u",
    },
    {
      id: 7,
      img: "https://i.pinimg.com/736x/56/b4/b5/56b4b517165d3f145bb7b583f46c3753.jpg",
      price: 10,
      title: "I love u",
    },
    {
      id: 8,
      img: "https://i.pinimg.com/1200x/c2/b6/0b/c2b60b00cd3500a35909f9708dc04023.jpg",
      price: 10,
      title: "I love u",
    },
  ];

  return (
    <div>
      <div className="w-full grid grid-cols-4 p-2 gap-3">
        {Products.map((value) => (
          <div key={value.id}>
            <div className="col-span-1 bg-blue-300 rounded-[10px] h-[500px]">
              <img
                className="w-full h-3/4 rounded-t-[10px]"
                src={value.img}
                alt={value.title}
              />
              <div className="w-full h-1/4 bg-gray-400 rounded-b-[10px] p-2 flex justify-center items-center flex-col">
                <p className="text-xl font-bold">{value.price}$</p>
                <button type="button"
                onClick={()=>navigation(`/order/${value.id}`)}>
                  <div className="py-2.5 px-[15px] bg-green-300 text-white hover:bg-green-600 rounded-[20px]">
                    @BuyNow
                  </div>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}