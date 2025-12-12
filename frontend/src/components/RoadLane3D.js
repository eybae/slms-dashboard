import React, { useEffect, useRef } from "react";
import * as THREE from "three";

function RoadLane3D({ laneOn, brightnessLevel }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mountNode = mountRef.current;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xeeeeee);

    const camera = new THREE.PerspectiveCamera(
      75,
      mountNode.clientWidth / mountNode.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 15, 7);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(mountNode.clientWidth, mountNode.clientHeight);
    mountNode.appendChild(renderer.domElement);

    // 도로 Plane
    const roadGeometry = new THREE.PlaneGeometry(15, 40);
    const roadMaterial = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#777777"),
      side: THREE.DoubleSide,
    });
    const road = new THREE.Mesh(roadGeometry, roadMaterial);
    road.rotation.x = -Math.PI / 2;
    scene.add(road);

    // 색상 단계 정의 (밝기 단계별)
    const whiteLevels = ["#cccccc", "#dddddd", "#eeeeee", "#f5f5f5", "#ffffff"];
    const yellowLevels = ["#999900", "#aaaa00", "#bbbb00", "#dddd00", "#ffff00"];

    // Off 상태일 때 차선 색상 (바닥보다 진한 색)
    const offWhite = "#333333";
    const offYellow = "#444400";

    // 차선 색상 선택
    const whiteColor = laneOn ? whiteLevels[brightnessLevel - 1] : offWhite;
    const yellowColor = laneOn ? yellowLevels[brightnessLevel - 1] : offYellow;

    const whiteMaterial = new THREE.MeshBasicMaterial({ color: whiteColor });
    const yellowMaterial = new THREE.MeshBasicMaterial({ color: yellowColor });

    const laneWidth = 0.15;   // 15cm
    const laneHeight = 0.01;
    const laneLength = 40;

    // 좌표 배치
    const centerLaneX = 0;
    const leftLaneX = -3;
    const rightLaneX = 3;
    const leftShoulderX = -6.15;
    const rightShoulderX = 6.15;

    // 중앙 차선 (노란색)
    const centerLane = new THREE.Mesh(
      new THREE.BoxGeometry(laneWidth, laneHeight, laneLength),
      yellowMaterial
    );
    centerLane.position.set(centerLaneX, laneHeight, 0);
    scene.add(centerLane);

    // 왼쪽 차선 (흰색)
    const leftLane = new THREE.Mesh(
      new THREE.BoxGeometry(laneWidth, laneHeight, laneLength),
      whiteMaterial
    );
    leftLane.position.set(leftLaneX, laneHeight, 0);
    scene.add(leftLane);

    // 오른쪽 차선 (흰색)
    const rightLane = new THREE.Mesh(
      new THREE.BoxGeometry(laneWidth, laneHeight, laneLength),
      whiteMaterial
    );
    rightLane.position.set(rightLaneX, laneHeight, 0);
    scene.add(rightLane);

    // 왼쪽 갓길 차선 (흰색)
    const leftShoulderLane = new THREE.Mesh(
      new THREE.BoxGeometry(laneWidth, laneHeight, laneLength),
      whiteMaterial
    );
    leftShoulderLane.position.set(leftShoulderX, laneHeight, 0);
    scene.add(leftShoulderLane);

    // 오른쪽 갓길 차선 (흰색)
    const rightShoulderLane = new THREE.Mesh(
      new THREE.BoxGeometry(laneWidth, laneHeight, laneLength),
      whiteMaterial
    );
    rightShoulderLane.position.set(rightShoulderX, laneHeight, 0);
    scene.add(rightShoulderLane);

    // 애니메이션 루프
    const animate = () => {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    // cleanup
    return () => {
      renderer.dispose();
      scene.clear();
      if (renderer.domElement && mountNode.contains(renderer.domElement)) {
        mountNode.removeChild(renderer.domElement);
      }
    };
  }, [laneOn, brightnessLevel]);

  return <div style={{ width: "100%", height: "600px" }} ref={mountRef}></div>;
}

export default RoadLane3D;
