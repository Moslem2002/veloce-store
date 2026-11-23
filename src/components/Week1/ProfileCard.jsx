function ProfileCard({ data }) {
  return (
    <>
      {data.map((el, index) => {
        return (
          <div key={index}>
            <h2 className="font-black">Week one</h2>
            <ul className="flex flex-col gap-1.5">
              <li>Name: {el.name}</li>
              <li>Age: {el.age}</li>
              <li>Skill: {el.skill}</li>
              <li>Email: {el.email}</li>
              <li>Description: {el.description}</li>
            </ul>
          </div>
        );
      })}
    </>
  );
}

export default ProfileCard;
