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
    <div className="w-4xl mx-auto mt-15 font-Inter">
      <ProfileCard data={myResumeData} />

      <WeekTwo />
    </div>
  );
}

export default App;
