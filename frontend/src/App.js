import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  Paper,
} from "@mui/material";
import DashboardView from "./components/DashboardView";
import ManualControlView from "./components/ManualControlView";

function App() {
  const [tab, setTab] = useState("dashboard");

  // 🔹 Global 상태 (차선 On/Off, 밝기 단계)
  const [laneOn, setLaneOn] = useState(false);
  const [brightnessLevel, setBrightnessLevel] = useState(3); // 1~5 단계

  return (
    <Container maxWidth="lg">
      {/* 상단 타이틀 */}
      <AppBar position="static">
        <Toolbar sx={{ justifyContent: "center" }}>
          <Typography variant="h4" fontWeight="bold">
            SLMS 대시보드
          </Typography>
        </Toolbar>
      </AppBar>

      {/* 탭 버튼 */}
      <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 2 }}>
        {["dashboard", "auto", "manual", "camera", "log"].map((name) => (
          <Button
            key={name}
            variant="contained"
            color={tab === name ? "primary" : "inherit"}
            onClick={() => setTab(name)}
          >
            {name === "dashboard"
              ? "대시보드"
              : name === "auto"
              ? "자동제어"
              : name === "manual"
              ? "수동제어"
              : name === "camera"
              ? "카메라제어"
              : "로그"}
          </Button>
        ))}
      </Box>

      {/* 탭 콘텐츠 */}
      <Paper elevation={3} sx={{ p: 4, mt: 3 }}>
        {tab === "dashboard" && (
          <DashboardView laneOn={laneOn} brightnessLevel={brightnessLevel} />
        )}
        {tab === "manual" && (
          <ManualControlView
            laneOn={laneOn}
            setLaneOn={setLaneOn}
            brightnessLevel={brightnessLevel}
            setBrightnessLevel={setBrightnessLevel}
          />
        )}
        {tab === "auto" && <Typography variant="h5">자동제어 화면</Typography>}
        {tab === "camera" && <Typography variant="h5">카메라제어 화면</Typography>}
        {tab === "log" && <Typography variant="h5">로그 화면</Typography>}
      </Paper>

      {/* 하단 푸터 */}
      <Box sx={{ textAlign: "center", mt: 4, p: 2, borderTop: "1px solid #ccc" }}>
        <Typography variant="body2">Copyright © JBLab Inc.</Typography>
      </Box>
    </Container>
  );
}

export default App;
