import "remixicon/fonts/remixicon.css";

const RightCardContent = (props) => {
  console.log(props.color);
  return (
    <div>
      <div className="absolute top-0 left-0 h-full w-full p-5  flex flex-col justify-between">
        <h2 className="bg-white font-semibold rounded-full h-14 w-14 flex justify-center items-center text-2xl ">
          {props.id + 1}
        </h2>
        <div>
          <p className="text-xl leading-normal  text-white mb-3 pt-60 text-shadow:2xs">
            Option recuse, culpa ex in eni quart.italic quotes are available for
            my react language and other also available.
          </p>
        </div>
        <div className="flex justify-between">
          <button
            style={{ backgroundColor: props.color }}
            className="text-white font-medium px-8 py-2 rounded-full text-lg "
          >
            {props.tag}
          </button>

          <button className=" text-white font-medium px-4 py-2 rounded-full text-lg ">
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
