import chrisban from "../__stash/design/desktop-design.jpg";

export default function App() {
  return (
    <div>
      <img src={chrisban} alt="hehehehehehehehehehehe keeeeeleoaaaan!" />
      <Button />
    </div>
  );
}

function Button() {
  return <button>Hello I am a button</button>;
}
