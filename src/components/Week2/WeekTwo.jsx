import SmartCounter from "./SmartCounter";
import LiveSearch from "./LiveSearch";

function Week2() {
  return (
    <>
      <h1 className="font-black mt-10">Week two:</h1>
      <h2 className="font-semibold mt-5"> 01-useState</h2>
      <SmartCounter />

      <h2 className="font-semibold mt-5">
        02-Immutability, Spread (...) and useEffect
      </h2>
      <LiveSearch />
    </>
  );
}

export default Week2;
