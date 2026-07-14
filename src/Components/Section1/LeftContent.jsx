import HeroText from "./HeroText";
import Arrow from "./Arrow";

const LeftContent = () => {
  return (
    <div className="h-full flex-column justify-between w-1/3  ">
      <HeroText />
      <Arrow />
    </div>
  );
};

export default LeftContent;
