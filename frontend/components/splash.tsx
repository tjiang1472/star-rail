export default function Splash({ avatarDetailList }: any) {
  return (
    <div>
      <img
        src={`https://raw.githubusercontent.com/FortOfFans/HSR/main/spriteoutput/avatardrawcard/${avatarDetailList.avatarId}.png`}
      ></img>
      <img
        src={`https://raw.githubusercontent.com/FortOfFans/HSR/main/spriteoutput/lightconemaxfigures/${avatarDetailList.equipment.tid}.png`}
      ></img>
    </div>
  );
}
