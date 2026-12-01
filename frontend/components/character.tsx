import Relic from "../components/relics";
import Stats from "../components/stats";
import Splash from "../components/splash";
import { useState } from "react";
export default function Characters({ avatarDetailList }: any) {
  function log() {
    console.log(active);
  }

  const [active, setActive] = useState<any>();

  return (
    <div>
      <button onClick={log}></button>
      {avatarDetailList?.map((character: any) => (
        <img
          key={character.avatarId}
          src={`https://raw.githubusercontent.com/FortOfFans/HSR/main/spriteoutput/avatarroundicon/avatar/${character.avatarId}.png`}
          style={{ cursor: "pointer" }}
          onClick={() => setActive(character)}
        ></img>
      ))}
      {active && <Splash avatarDetailList={active}></Splash>}
      {active && <Stats avatarDetailList={active}></Stats>}
      {active && <Relic avatarDetailList={active}></Relic>}
    </div>
  );
}
