import React from "react";
import { Box, Typography } from "@mui/material";
import RoadLane3D from "./RoadLane3D";

function DashboardView({ laneOn, brightnessLevel }) {
  return (
    <Box sx={{ display: "flex", gap: 3 }}>
      {/* 좌측: 3D 그래픽 모니터링 */}
      <Box sx={{ flex: 1, border: "1px solid #ccc", p: 2 }}>
        <Typography variant="h6">도로 차선 모니터링 (3D)</Typography>

        {/* 🔹 상태 표시 (텍스트로 깔끔하게) */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 4, mt: 2 }}>
          <Typography variant="body1">
            차선 상태: <strong>{laneOn ? "On" : "Off"}</strong>
          </Typography>
          <Typography variant="body1">
            밝기 단계: <strong>{laneOn ? brightnessLevel : 0}</strong>
          </Typography>
        </Box>

        <RoadLane3D laneOn={laneOn} brightnessLevel={brightnessLevel} />
      </Box>

      {/* 우측: 카메라 영상 스트리밍 */}
      <Box sx={{ flex: 1, border: "1px solid #ccc", p: 2 }}>
        <Typography variant="h6">카메라 영상 스트리밍</Typography>
        <Typography variant="h6">통향량 :        /  평균 속도 :   </Typography>
        <Box
          sx={{
            mt: 2,
            height: 600,
            backgroundColor: "#000",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
          }}
        >
          <Typography>카메라 영상 영역</Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default DashboardView;
