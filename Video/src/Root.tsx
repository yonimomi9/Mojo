import React from "react";
import { Composition, Folder } from "remotion";
import { ChatLayerBuild } from "./chat";

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Mojo">
      <Composition
        id="MojoChatLayers"
        component={ChatLayerBuild}
        fps={30}
        width={1080}
        height={1920}
        durationInFrames={510}
      />
    </Folder>
  );
};
