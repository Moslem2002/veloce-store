import ProfileCard from "./components/Week1/ProfileCard";
import WeekTwo from "./components/Week2/WeekTwo";

const myResumeData = [
  {
    name: "Moslem",
    age: "24",
    skill: "Front-End developer",
    email: "Bazgi513@gmail.com",
    description: "This is My resume passed via props!",
  },
];

function App() {
  return (
    <div className="w-4xl mx-auto mt-15">
      <div>
        <h1>Hello React!</h1>
        <ProfileCard data={myResumeData} />
      </div>

      <div className="mt-10">
        <WeekTwo />
      </div>
    </div>
  );
}

export default App;
