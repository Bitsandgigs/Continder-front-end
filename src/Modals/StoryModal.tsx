
  import React, { useState, useEffect } from "react";
import {
  Modal,
  View,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Image,
} from "react-native";
import { ImageIndex } from "../theme/ImageIndex";
import { Color } from "../theme/Colors";

export default function StoryModal({ visible, onClose  , story}) {
  const [progress, setProgress] = useState(0); // 0 to 1

  useEffect(() => {
    let interval;

    if (visible) {
      setProgress(0); // reset progress jab bhi modal open ho

      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 1) {
            clearInterval(interval);
            onClose(); // ✅ modal close jab complete
            return 1;
          }
          return prev + 0.01; // har step me +0.01 (≈ 10 sec me full)
        });
      }, 100); // 100ms * 100 = 10s
    }

    return () => clearInterval(interval);
  }, [visible]);

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={false}
      onRequestClose={onClose}
    >
      <ImageBackground
        source={story} // background story image
        style={styles.background}
      >
        {/* Progress bar */}
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { flex: progress }]} />
          <View style={{ flex: 1 - progress }} />
        </View>

        {/* Close Button */}
        <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
          <Image source={ImageIndex.close} style={styles.closeIcon} />
        </TouchableOpacity>
      </ImageBackground>
    </Modal>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: "cover",
  },
  progressBarContainer: {
    flexDirection: "row",
    height: 3,
    marginTop: 20,
    marginHorizontal: 10,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressBar: {
    backgroundColor: "#fff",
  },
  closeBtn: {
    position: "absolute",
    top: 60,
    right: 30,
  },
  closeIcon: {
    width: 20,
    height: 20,
    tintColor: Color.white,
  },
});
