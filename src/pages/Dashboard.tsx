import React from "react";
import MealPhoto from "@/assets/images/meal-history-1.jpg";
import './Dashboard.scss';

const Dashboard = () => {
  const listItem = [
    {
      id: 1,
      photo: MealPhoto,
      title: "Meal 1",
    },
    {
        id: 1,
        photo: MealPhoto,
        title: "Meal 1",
      }, {
        id: 1,
        photo: MealPhoto,
        title: "Meal 1",
      }, {
        id: 1,
        photo: MealPhoto,
        title: "Meal 1",
      }, {
        id: 1,
        photo: MealPhoto,
        title: "Meal 1",
      },
    {
      id: 1,
      photo: MealPhoto,
      title: "Meal 1",
    },
    {
      id: 1,
      photo: MealPhoto,
      title: "Meal 1",
    },
    {
      id: 1,
      photo: MealPhoto,
      title: "Meal 1",
    },
    {
      id: 1,
      photo: MealPhoto,
      title: "Meal 1",
    },
    {
      id: 1,
      photo: MealPhoto,
      title: "Meal 1",
    },
  ];
  return (
    <div className="dashboard">
      <div className="grid">
        {listItem?.map((item) => (
          <div className="grid-item">
            <img src={item.photo} alt={item.title}  />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
