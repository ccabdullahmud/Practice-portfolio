import colors from "../theme";
import Card from "./Card";
import PushButton from "./PushButton";

const Banner = () => {
  return (
    <Card>
      <div
        style={{ color: colors.text.secondary }}
        className="heading flex justify-between items-center"
      >
        <h3 style={{ fontSize: "1.5rem" }}>UI/UX Designer</h3>
        <div
          style={{ fontSize: "0.75rem", fontWeight: "500" }}
          className="work-avail uppercase flex items-center gap-2"
        >
          <div
            style={{ backgroundColor: colors.accent }}
            className="w-2 h-2 rounded-full "
          ></div>
          Available for job
        </div>
      </div>
      <div className="flex justify-between items-center">
        <div className="leftcontent">
          <h2 style={{ fontWeight: "bold", fontSize: "2rem" }}>
            I'm Abdullah Mudassir
          </h2>
          <h4 style={{ color: colors.text.secondary }}>
            I design digital products with great experience
          </h4>
          <div className="buttons flex gap-2 pt-10">
            <PushButton 
            primaryclr={colors.accent} 
            text="Hire Me" 
            icon="../src/assets/Vector.png" />
            <PushButton
              primaryclr={colors.background}
              text="Copy Email"
              icon="../src/assets/Vector2.png"
            />
          </div>
        </div>
        <div className="rightcontent border-4 rounded-full border-gray-600">
          <img src="./src/assets/avatar.png" alt="" />
        </div>
      </div>
    </Card>
  );
};

export default Banner;
