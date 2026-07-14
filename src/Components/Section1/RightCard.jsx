import RightCardContent from "./RightCardContent";
const RightCard = (props) => {
  console.log(props.color);
  return (
    <div
      id="right"
      className="h-full shrink-0  overflow-hidden relative  w-65 bg-red-300  rounded-3xl"
    >
      <img className="h-full w-full object-cover" src={props.img} alt="img" />
      <RightCardContent id={props.id} tag={props.tag} color={props.color} />
    </div>
  );
};
export default RightCard;
