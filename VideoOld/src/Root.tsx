import React from "react";
import {Composition} from "remotion";
import {GlassyChatScene} from "./compositions/glassy-chat/GlassyChatScene";
import {
  defaultGlassyChatProps,
  glassyChatSchema,
} from "./compositions/glassy-chat/schema";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="GlassyChatEntrance"
      component={GlassyChatScene}
      schema={glassyChatSchema}
      durationInFrames={240}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={defaultGlassyChatProps}
    />
  );
};
