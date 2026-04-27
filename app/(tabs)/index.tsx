import { LinearGradient } from "expo-linear-gradient";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect, useRef, useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

SplashScreen.preventAutoHideAsync();

export default function HomeScreen() {
  const [overs, setOvers] = useState<number | null>(null);
  const [wicketsLimit, setWicketsLimit] = useState<number | null>(null);

  const [oversInput, setOversInput] = useState("");
  const [extraRunType, setExtraRunType] = useState("");
  const [wicketsInput, setWicketsInput] = useState("");
  const [currentBall, setCurrentBall] = useState(0);
  const [runs, setRuns] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [inning, setInning] = useState(1);
  const [target, setTarget] = useState<number | null>(null);
  const [outRuns, setOutRuns] = useState("");
  const [extraRuns, setExtraRuns] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showOutModal, setShowOutModal] = useState(false);

  const [history, setHistory] = useState<any[]>([]);

  const scrollRef = useRef<ScrollView>(null);

  const totalBalls = overs ? overs * 6 : 0;

  useEffect(() => {
    async function prepare() {
      try {
        // simulate loading (or load fonts, data etc.)
        await new Promise((resolve) => setTimeout(resolve, 1500));
      } catch (e) {
        console.warn(e);
      } finally {
        await SplashScreen.hideAsync(); // ✅ hide splash
      }
    }

    prepare();
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [history]);

  const startMatch = () => {
    const o = parseInt(oversInput, 10);
    const w = parseInt(wicketsInput, 10);

    if (!o || !w) {
      alert("Please enter valid values");
      return;
    }

    setOvers(o);
    setWicketsLimit(w);
  };

  const handleRun = (run: number) => {
    setRuns((prev) => prev + run);
    setHistory((prev) => [...prev, { type: "run", runs: run }]);
    nextBall();
  };

  const handleOut = () => {
    setShowOutModal(true);
  };

  const handleExtra = (type: string) => {
    setExtraRunType(type);
    setShowModal(true);
  };

  const confirmExtraRun = () => {
    const extra = parseInt(extraRuns || "0", 10);
    if (extraRunType !== "B") {
      setRuns((prev) => prev + extra + 1);
      setHistory((prev) => [...prev, { type: extraRunType, runs: extra + 1 }]);
    } else {
      setRuns((prev) => prev + extra);
      setHistory((prev) => [...prev, { type: extraRunType, runs: extra }]);
      nextBall();
    }
    setExtraRuns("");
    setExtraRunType("");
    setShowModal(false);
  };

  const confirmOut = () => {
    const runsToAdd = parseInt(outRuns || "0", 10);

    const updatedRuns = runs + runsToAdd;
    const updatedWickets = wickets + 1;

    setRuns(updatedRuns);
    setWickets(updatedWickets);

    setShowOutModal(false);
    setOutRuns("");

    if (wickets + 1 === wicketsLimit) {
      if (inning === 1) {
        setTarget(updatedRuns + 1);
        alert("All Out! 1st Innings Complete!");
        resetForSecondInning();
      } else {
        alert("All Out! Match Finished!");
        setHistory([]);
      }
    } else {
      nextBall();
    }
    setHistory((prev) => [...prev, { type: "out", runs: runsToAdd }]);
  };

  const nextBall = () => {
    if (inning === 2 && target && runs >= target) {
      alert("Chasing Team Won 🎉");
      return;
    }
    if (currentBall + 1 === totalBalls) {
      if (inning === 1) {
        setTarget(runs + 1);
        alert("1st Innings Complete!");
        resetForSecondInning();
      } else {
        alert("Match Finished!");
      }
    } else {
      setCurrentBall((prev) => prev + 1);
    }
  };

  const requiredRunRate = () => {
    if (!target) return "0.00";

    const ballsRemaining = totalBalls - currentBall;
    const runsNeeded = target - runs;

    if (ballsRemaining <= 0) return "0.00";

    return ((runsNeeded * 6) / ballsRemaining).toFixed(2);
  };

  const matchStatus = () => {
    if (!target) return "";

    const runsNeeded = target - runs;
    const ballsRemaining = totalBalls - currentBall;

    if (runsNeeded <= 0) return "Target Achieved 🎉";
    if (ballsRemaining <= 0) return "No Balls Left";

    return `${runsNeeded} runs needed in ${ballsRemaining} balls`;
  };

  const resetMatch = () => {
    setOvers(null);
    setWicketsLimit(null);
    setOversInput("");
    setWicketsInput("");

    setRuns(0);
    setWickets(0);
    setCurrentBall(0);
    setInning(1);
    setTarget(null);

    setHistory([]);
  };

  const resetForSecondInning = () => {
    setInning(2);
    setRuns(0);
    setWickets(0);
    setCurrentBall(0);
    setHistory([]);
  };

  const getOverDisplay = () => {
    const over = Math.floor(currentBall / 6);
    const ball = currentBall % 6;
    return `${over}.${ball}`;
  };

  const runRate = () => {
    if (currentBall === 0) return "0.00";
    return ((runs * 6) / currentBall).toFixed(2);
  };

  const undoLastBall = () => {
    if (history.length === 0) return;

    const last = history[history.length - 1];

    // reverse runs
    setRuns((prev) => prev - last.runs);

    // reverse wicket
    if (last.type === "out") {
      setWickets((prev) => prev - 1);
    }

    // remove last history
    setHistory((prev) => prev.slice(0, -1));

    // go back one ball
    if (last.type !== "extra") {
      setCurrentBall((prev) => Math.max(prev - 1, 0));
    }
  };

  const renderExtraText = (type: string, run: number) => {
    switch (type) {
      case "out":
        return run > 0 ? `W+${run}` : "W";
      case "NB":
        return run > 1 ? `NB+${run - 1}` : "NB";
      case "WD":
        return run > 1 ? `WD+${run - 1}` : "WD";
      case "B":
        return `${run}B`;
      default:
        return run;
    }
  };

  const groupedOvers = () => {
    const overs: any[] = [];
    let temp: any[] = [];

    history.forEach((ball, index) => {
      temp.push(ball);

      if ((index + 1) % 6 === 0) {
        overs.push(temp);
        temp = [];
      }
    });

    if (temp.length > 0) overs.push(temp);

    return overs;
  };

  if (!overs || !wicketsLimit) {
    return (
      <LinearGradient
        colors={["#1b5e20", "#2e7d32", "#1b5e20"]}
        style={styles.startWrapper}
      >
        {/* <View style={styles.startWrapper}> */}
        <View style={styles.startCard}>
          <Text style={styles.startTitle}>Cricket Scrorer</Text>

          <Text style={styles.label}>Number of Overs</Text>
          <TextInput
            value={oversInput}
            onChangeText={setOversInput}
            keyboardType="numeric"
            placeholder="e.g. 5"
            placeholderTextColor="#aaa"
            style={styles.darkInput}
          />

          <Text style={styles.label}>Number of Wickets</Text>
          <TextInput
            value={wicketsInput}
            onChangeText={setWicketsInput}
            keyboardType="numeric"
            placeholder="e.g. 5"
            placeholderTextColor="#aaa"
            style={styles.darkInput}
          />

          <Pressable style={styles.startBtn} onPress={startMatch}>
            <Text style={styles.startBtnText}>Start Match</Text>
          </Pressable>
        </View>
        {/* </View> */}
      </LinearGradient>
    );
  }

  const isMatchStarted = overs && wicketsLimit;
  const isUndoDisabled = history.length === 0;
  return (
    <LinearGradient
      colors={["#1b5e20", "#2e7d32", "#1b5e20"]}
      style={styles.container}
    >
      {/* <View style={styles.container}> */}
      <View style={styles.header}>
        <Text style={styles.titleHeader}>Inning {inning}</Text>
        <View style={styles.headerRow}>
          <View style={styles.leftBox}>
            <Text style={styles.score}>
              {runs}/{wickets}
            </Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.rightBox}>
            <Text style={styles.over}>Overs {getOverDisplay()}</Text>

            {inning === 1 ? (
              <Text style={styles.rate}>CRR: {runRate()}</Text>
            ) : (
              <>
                <Text style={styles.rate}>RRR: {requiredRunRate()}</Text>
                {/* <Text style={styles.status}>{matchStatus()}</Text> */}
              </>
            )}
            <Text style={styles.over}>Wkts Left: {wicketsLimit - wickets}</Text>
            {inning === 2 && (
              <Text style={styles.status}>Target: {target}</Text>
            )}
          </View>
        </View>
        {inning === 2 && <Text style={styles.status}>{matchStatus()}</Text>}
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.resetBtn,
          !isMatchStarted && { opacity: 0.4 },
          pressed && { opacity: 0.7 },
        ]}
        onPress={resetMatch}
        disabled={!isMatchStarted}
      >
        <Text style={styles.resetText}>Reset Match</Text>
      </Pressable>
      <Pressable
        style={({ pressed }) => [
          styles.undoBtn,
          isUndoDisabled && { opacity: 0.4 },
          pressed && { opacity: 0.7 },
        ]}
        onPress={undoLastBall}
        disabled={isUndoDisabled}
      >
        <Text style={styles.undoText}>Undo Last Ball</Text>
      </Pressable>

      <View style={styles.buttons}>
        {[0, 1, 2, 3, 4, 6].map((r) => (
          <Pressable
            key={r}
            style={({ pressed }) => [styles.btn, pressed && { opacity: 0.7 }]}
            onPress={() => handleRun(r)}
          >
            <Text>{r}</Text>
          </Pressable>
        ))}

        <Pressable
          style={({ pressed }) => [styles.btn, pressed && { opacity: 0.7 }]}
          onPress={handleOut}
        >
          <Text>Out</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.btn, pressed && { opacity: 0.7 }]}
          onPress={() => handleExtra("NB")}
        >
          <Text>No Ball</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.btn, pressed && { opacity: 0.7 }]}
          onPress={() => handleExtra("WD")}
        >
          <Text>Wide</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.btn, pressed && { opacity: 0.7 }]}
          onPress={() => handleExtra("B")}
        >
          <Text>Byes</Text>
        </Pressable>
      </View>

      <Text style={{ fontWeight: "bold", marginBottom: 10 }}>
        Ball History:
      </Text>
      {/* <View style={{ marginTop: 20 }}> */}
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          flexDirection: "row",
          alignItems: "center",
          paddingVertical: 10,
        }}
      >
        <View style={{ flexDirection: "row", flexWrap: "center" }}>
          {history.map((h, index) => {
            let bgColor = "#eee";
            let textColor = "#000";
            let fontWeight: "normal" | "bold" = "normal";

            if (h.type === "out") {
              bgColor = "red";
              textColor = "white";
              fontWeight = "bold";
            } else if (h.runs === 4) {
              bgColor = "blue";
              textColor = "white";
              fontWeight = "bold";
            } else if (h.runs === 6) {
              bgColor = "green";
              textColor = "white";
              fontWeight = "bold";
            }
            return (
              <View
                key={index}
                // style={{ flexDirection: "row", alignItems: "center" }}
              >
                <View
                  key={index}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    justifyContent: "center",
                    alignItems: "center",
                    margin: 5,
                    backgroundColor: bgColor,
                    borderWidth: 1,
                    borderColor: "#ccc",
                    shadowColor: "#000",
                    shadowOpacity: 0.2,
                    shadowRadius: 3,
                  }}
                >
                  <Text style={{ color: textColor, fontWeight }}>
                    {renderExtraText(h.type, h.runs)}
                    {/* {h.type === "out"
                      ? `W+${h.runs}`
                      : h.type === "extra"
                      ? `NB+${h.runs - 1}`
                      : h.runs} */}
                  </Text>
                </View>
                {(index + 1) % 6 === 0 && (
                  <Text style={{ fontWeight: "bold" }}>|</Text>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>
      {/* </View> */}

      <Modal visible={showModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Enter Runs</Text>
            <Text style={styles.modalSubtitle}>Runs scored on this ball</Text>

            <TextInput
              value={extraRuns}
              onChangeText={setExtraRuns}
              keyboardType="numeric"
              placeholder="e.g. 2"
              placeholderTextColor="#aaa"
              style={styles.modalInput}
            />

            <Pressable
              style={({ pressed }) => [
                styles.modalBtn,
                pressed && { opacity: 0.7, transform: [{ scale: 0.97 }] },
              ]}
              android_ripple={{ color: "#444" }}
              onPress={() => confirmExtraRun()}
            >
              <Text style={styles.modalBtnText}>OK</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <Modal visible={showOutModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Enter Runs</Text>
            <Text style={styles.modalSubtitle}>Runs scored on this ball</Text>

            <TextInput
              value={outRuns}
              onChangeText={setOutRuns}
              keyboardType="numeric"
              placeholder="e.g. 2"
              placeholderTextColor="#aaa"
              style={styles.modalInput}
            />

            <Pressable
              style={({ pressed }) => [
                styles.modalBtn,
                pressed && { opacity: 0.7, transform: [{ scale: 0.97 }] },
              ]}
              android_ripple={{ color: "#444" }}
              onPress={confirmOut}
            >
              <Text style={styles.modalBtnText}>OK</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
      {/* </View> */}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    width: 200,
    padding: 10,
    marginBottom: 15,
    borderRadius: 6,
    textAlign: "center",
  },
  container: {
    flex: 1,
    // justifyContent: "center",
    alignItems: "center",
    paddingTop: 40,
    backgroundColor: "#2e7d32",
    position: "relative",
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },

  buttons: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 20,
    justifyContent: "center",
  },
  btn: {
    backgroundColor: "#f5f5f5",
    paddingVertical: 14,
    paddingHorizontal: 18,
    margin: 6,
    borderRadius: 12,
    minWidth: 60,
    alignItems: "center",

    // shadow
    elevation: 2,
  },
  modal: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    width: "100%",
    marginTop: 60,
    paddingVertical: 20,
    paddingHorizontal: 16,
    backgroundColor: "#121212",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    alignItems: "center",
  },

  inning: {
    color: "#aaa",
    fontSize: 14,
  },

  score: {
    color: "#fff",
    fontSize: 36,
    fontWeight: "bold",
  },

  over: {
    color: "#ccc",
  },

  rate: {
    color: "#4caf50",
    marginTop: 5,
  },

  status: {
    color: "#fff",
    marginTop: 5,
    fontWeight: "bold",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  overRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  overLabel: {
    width: 30,
    fontWeight: "bold",
  },

  ball: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 4,
    elevation: 3,
  },
  resetBtn: {
    position: "absolute",
    top: 50,
    left: 20,
    backgroundColor: "#e53935",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 25,
    zIndex: 10,

    // Shadow (iOS)
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,

    // Elevation (Android)
    elevation: 6,
  },

  resetText: {
    color: "#fff",
    fontWeight: "bold",
  },

  undoBtn: {
    position: "absolute",
    top: 50,
    right: 20,
    backgroundColor: "#1e88e5",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 25,
    zIndex: 10,

    // Shadow (iOS)
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,

    // Elevation (Android)
    elevation: 6,
  },

  undoText: {
    color: "#fff",
    fontWeight: "bold",
  },

  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },

  titleHeader: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  headerRow: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    justifyContent: "space-between",
  },

  leftBox: {
    flex: 1,
    alignItems: "flex-start",
  },

  rightBox: {
    flex: 1,
    alignItems: "flex-end",
  },

  separator: {
    width: 1,
    height: 50,
    backgroundColor: "#444",
    marginHorizontal: 10,
  },

  startWrapper: {
    flex: 1,
    backgroundColor: "#2e7d32",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  startCard: {
    width: "100%",
    backgroundColor: "#111",
    borderRadius: 20,
    padding: 20,

    // Shadow (iOS)
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,

    // Elevation (Android)
    elevation: 5,
  },

  startTitle: {
    fontSize: 28,
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 5,
  },

  startSubtitle: {
    fontSize: 14,
    color: "#aaa",
    textAlign: "center",
    marginBottom: 20,
  },

  label: {
    color: "#fff",
    marginBottom: 5,
    fontSize: 14,
  },

  darkInput: {
    borderWidth: 1,
    borderColor: "#333",
    backgroundColor: "#1a1a1a",
    color: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },

  startBtn: {
    backgroundColor: "#1e88e5",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  startBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)", // dim background
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  modalCard: {
    width: "100%",
    backgroundColor: "#111",
    borderRadius: 20,
    padding: 20,

    // shadow
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },

  modalTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 5,
  },

  modalSubtitle: {
    color: "#aaa",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 20,
  },

  modalInput: {
    borderWidth: 1,
    borderColor: "#333",
    backgroundColor: "#1a1a1a",
    color: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
    textAlign: "center",
  },

  modalBtn: {
    backgroundColor: "#1e88e5",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  modalBtnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
