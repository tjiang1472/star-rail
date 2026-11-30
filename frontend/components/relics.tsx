import { relicstat } from "../dictionary/relictype";

export default function Relic({ avatarDetailList }: any) {
  function find(name: any) {
    return <div>{relicstat[name]}</div>;
  }
  function multiply(value: any) {
    let notPercent = false;
    if (value < 1) {
      notPercent = true;
    }
    return (
      <div>
        {notPercent ? (
          <div>{(value * 100).toFixed(1)}%</div>
        ) : (
          <div>{value.toFixed(1)}</div>
        )}
      </div>
    );
  }
  return (
    <div>
      {avatarDetailList?.map((character: any) => (
        <div key={character.avatarId}>
          {character.relicList.map((relic: any) => (
            <div key={relic.type}>
              <img
                src={`https://raw.githubusercontent.com/FortOfFans/HSR/main/spriteoutput/relicfigures/IconRelic_${relic._flat.setID}_${relic.tid % 10}.png`}
              ></img>
              <div>
                +{relic.level}
                {relic._flat.props.map((test: any, index: number) => (
                  <div key={index}>
                    {find(test.type)}
                    {multiply(test.value)}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
