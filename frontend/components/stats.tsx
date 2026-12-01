import { baseinfo } from "../dictionary/baseinfo";

export default function Stats({ avatarDetailList }: any) {
  function find(id: any) {
    return (
      <div>
        {baseinfo[id].name}
        {baseinfo[id].rarity}
        {baseinfo[id].element}
        {baseinfo[id].path}
      </div>
    );
  }

  return (
    <div>
      {/* {avatarDetailList?.map((character: any) => (
        <div key={character.avatarId}>{find(character.avatarId)}</div>
      ))} */}
      {find(avatarDetailList.avatarId)}
      {avatarDetailList.level}
      {avatarDetailList.rank}
    </div>
  );
}
