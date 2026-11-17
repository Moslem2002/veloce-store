import { useState } from "react";

function SmartCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-gray-200 w-fit flex items-center gap-10 px-6 py-6 rounded-xl">
      <div className="flex flex-col justify-between items-center gap-3 text-white font-bold text-center text-xl">
        <button
          onClick={() => setCount((prev) => prev + 1)}
          className="bg-emerald-600 py-1.5 px-3 w-20 h-12 rounded-lg hover:bg-emerald-100 hover:text-emerald-600 transition-all duration-300"
        >
          +
        </button>
        <button
          onClick={() => setCount(0)}
          className="bg-emerald-600 py-1.5 px-3 w-20 h-12 rounded-lg hover:bg-emerald-100 hover:text-emerald-600 transition-all duration-300"
        >
          reset
        </button>
        <button
          onClick={() =>
            setCount((prev) => {
              return prev > 0 ? prev - 1 : 0;
            })
          }
          className="bg-emerald-600 py-1.5 px-3 w-20 h-12 rounded-lg hover:bg-emerald-100 hover:text-emerald-600 transition-all duration-300"
        >
          -
        </button>
      </div>
      <p className="font-bold px-14 text-2xl">{count}</p>
    </div>
  );
}

export default SmartCounter;

// ۱- ساخت state
// ۲- طراحی ظاهری
// ۳- نوشتن منطق روی + و - و ریست
// ۴- با هر کلیک روی علامت مثبت عدد افزایش
// ۵- با هر کلیک روی منفی عد کم - یه شرط اینکه شمارنده کمتر از صفر نباشد
// ۶- با ریست دکمه تمام شمارنده صفر می‌شود
