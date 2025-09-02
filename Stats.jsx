import React from "react";

const Stats = ({title, current, pre,  total}) => {
  const previousMonthUsers = pre;
  const currentMonthUsers = current;

  const difference = currentMonthUsers - previousMonthUsers;
  const percentChange =
    previousMonthUsers > 0
      ? ((difference / previousMonthUsers) * 100).toFixed(2)
      : "0";

  let status = "no change";
  if (difference > 0) status = "increase";
  else if (difference < 0) status = "decrease";

  return (
    <div className="flex items-center justify-between h-[25vh] w-[33%] bg-white shadow-md rounded-md px-[1vw] py-[.5vw]">
      <div className="">
        <h2>{title}</h2>
        <h1 className="text-[3vw]">{total}</h1>
        <div className="flex items-center">
          <img className="h-[15px]" src={status=== "increase" ? '/assets/icons/arrow-up-green.svg': '/assets/icons/arrow-down-red.svg'} alt="" />
          <p className="text-sm">
          <span
            className={
              status === "increase"
                ? "text-green-600"
                :"text-red-600"
            }
          >
            {percentChange}%
          </span>
        </p>
        </div>
      </div>
      <img className="h-[15vh] w-[40%]" src={status === "increase" ? '/assets/icons/increment.svg': '/assets/icons/decrement.svg'} alt="" />
    </div>
  );
};

export default Stats;
