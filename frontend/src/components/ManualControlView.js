import React from "react";
import { Box, Typography, Switch, Slider } from "@mui/material";
import RoadLane3D from "./RoadLane3D";

function ManualControlView({ laneOn, setLaneOn, brightnessLevel, setBrightnessLevel }) {
  return (
    <Box sx={{ flex: 1, border: "1px solid #ccc", p: 2 }}>
      <Typography variant="h6">도로 차선 제어 (3D)</Typography>

      {/* 🔹 상태 표시 + 제어 UI를 한 줄에 배치 */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 4,
          mt: 2,
        }}
      >
        {/* 차선 상태 */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography>차선 상태:</Typography>
          <Typography fontWeight="bold">{laneOn ? "On" : "Off"}</Typography>
          <Switch
            checked={laneOn}
            onChange={(e) => setLaneOn(e.target.checked)}
          />
        </Box>

        {/* 밝기 단계 */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexGrow: 1 }}>
          <Typography>밝기 단계:</Typography>
          <Typography fontWeight="bold">
            {laneOn ? brightnessLevel : 0}
          </Typography>
          {laneOn && (
            <Slider
              value={brightnessLevel}
              onChange={(e, val) => setBrightnessLevel(val)}
              min={1}
              max={5}
              step={1}
              marks
              sx={{ width: 200 }}
            />
          )}
        </Box>
      </Box>

      {/* 3D 그래픽 */}
      <Box sx={{ mt: 3 }}>
        <RoadLane3D laneOn={laneOn} brightnessLevel={brightnessLevel} />
      </Box>
    </Box>
  );
}

export default ManualControlView;


