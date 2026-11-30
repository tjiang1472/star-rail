import Relic from "../components/relics";
import Stats from "../components/stats";
import { useState } from "react";
export default function Characters({ avatarDetailList }: any) {
  function log() {
    console.log(avatarDetailList);
  }

  const [active, setActive] = useState<TBD>();

  return (
    <div>
      <button onClick={log}></button>
      {avatarDetailList?.map((character: any) => (
        <img
          key={character.avatarId}
          src={`https://raw.githubusercontent.com/FortOfFans/HSR/main/spriteoutput/avatarroundicon/avatar/${character.avatarId}.png`}
        ></img>
      ))}
      <Stats avatarDetailList={avatarDetailList}></Stats>
      {/* pass active status */}
      <Relic avatarDetailList={avatarDetailList}></Relic>
    </div>
  );
}
