import { Structure, Fill, Torch } from "gtnh-blueprint";

/** Floor torches and wall torches; `on` names the side the supporting wall is on. */
export function FloorAndWall() {
  return (
    <Structure name="Torch placement" size={[7, 4, 3]} viewHeight={240}>
      <Fill block="minecraft:stonebrick@0" from={[0, 0, 0]} to={[6, 0, 2]} />
      <Fill block="minecraft:stonebrick@0" from={[0, 1, 0]} to={[6, 3, 0]} />
      <Torch at={[1, 2, 1]} on="north" />
      <Torch at={[5, 2, 1]} on="north" />
      <Torch at={[3, 1, 2]} />
    </Structure>
  );
}

/** Wall sconces on a west wall, plus a floor torch beside them. */
export function WallSconces() {
  return (
    <Structure name="Wall sconces" size={[3, 4, 5]} viewHeight={300}>
      <Fill block="minecraft:cobblestone@0" from={[0, 0, 0]} to={[2, 0, 4]} />
      <Fill block="minecraft:cobblestone@0" from={[0, 1, 0]} to={[0, 3, 4]} />
      <Torch at={[1, 2, 1]} on="west" />
      <Torch at={[1, 2, 3]} on="west" />
      <Torch at={[2, 1, 2]} />
    </Structure>
  );
}
