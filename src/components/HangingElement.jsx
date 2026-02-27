const HangingElement = ({
  dark,
  imageSrc,
  valueText,
  labelText,
  imageWidth = "40px",
  imageHeight = "40px",
  boxWidth = "44px",
  boxHeight = "45px",
  valueWidth = "54px",
  valueHeight = "27px",
  labelWidth = "39px",
  labelHeight = "18px",
}) => {
  return (
    <div className="flex items-center gap-2 justify-center">
      <img
        src={imageSrc}
        alt="Icon"
        className="object-contain"
        style={{
          width: imageWidth,
          height: imageHeight,
        }}
      />

      <div
        className="flex flex-col items-center"
        style={{
          width: boxWidth,
          height: boxHeight,
        }}
      >
        <span
          style={{
            width: valueWidth,
            height: valueHeight,
            textAlign: "center",
            fontFamily: "Poppins",
            fontWeight: 700,
            fontSize: "24px",
            lineHeight: "150%",
            letterSpacing: "0px",
            color: dark ? "rgba(255,255,255,1)" : "rgba(255,255,255,1)",
          }}
        >
          {valueText}
        </span>

        <span
          style={{
            width: labelWidth,
            height: labelHeight,
            fontFamily: "Poppins",
            fontWeight: 400,
            fontSize: "12px",
            lineHeight: "150%",
            letterSpacing: "0px",
            color: dark ? "rgba(255,255,255,1)" : "rgba(255,255,255,1)",
          }}
        >
          {labelText}
        </span>
      </div>
    </div>
  );
};

export default HangingElement;
