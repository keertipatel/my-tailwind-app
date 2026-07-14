import Navbar from "../Section1/Navbar";
import Page1Content from "../Section1/Page1Content";

const Section1 = (props) => {
  console.log(props);
  return (
    <div className="h-screen w-full">
      <Navbar />
      <Page1Content users={props.users} />
    </div>
  );
};
export default Section1;
