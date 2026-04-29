import { LinearGradient } from "expo-linear-gradient";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect, useRef, useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { styles } from "../styles/indexStyle";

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

  const [showInningsSummary, setShowInningsSummary] = useState(false);
  const [showMatchSummary, setShowMatchSummary] = useState(false);

  const [isSuperOverEnabled, setIsSuperOverEnabled] = useState(false);
  const [superOverNumber, setSuperOverNumber] = useState<number | null>(null);

  const [firstInningScore, setFirstInningScore] = useState<{
    runs: number;
    wickets: number;
  }>({ runs: 0, wickets: 0 });

  const [history, setHistory] = useState<any[]>([]);

  const scrollRef = useRef<ScrollView>(null);

  const totalBalls = overs ? overs * 6 : 0;

  useEffect(() => {
    async function prepare() {
      try {
        await new Promise((resolve) => setTimeout(resolve, 1500));
      } catch (e) {
        console.warn(e);
      } finally {
        await SplashScreen.hideAsync();
      }
    }

    prepare();
  }, []);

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
    let finalRun = applySuperOverMultiplier(run);

    const updatedRuns = runs + finalRun;
    setRuns(updatedRuns);
    setHistory((prev) => [...prev, { type: "run", runs: finalRun }]);
    nextBall(updatedRuns);
  };

  const handleOut = () => {
    setShowOutModal(true);
  };

  const handleExtra = (type: string) => {
    setExtraRunType(type);
    setShowModal(true);
  };

  const applySuperOverMultiplier = (runs: number) => {
    return isSuperOverActive() ? runs * 2 : runs;
  };

  const confirmExtraRun = () => {
    const extra = parseInt(extraRuns || "0", 10);

    let baseRuns = extraRunType !== "B" ? extra + 1 : extra;

    const finalRuns = applySuperOverMultiplier(baseRuns);

    const updatedRuns = runs + finalRuns;

    setRuns(updatedRuns);

    // ✅ store FINAL value
    setHistory((prev) => [...prev, { type: extraRunType, runs: finalRuns }]);

    if (extraRunType === "B") {
      nextBall(updatedRuns);
    }

    setExtraRuns("");
    setExtraRunType("");
    setShowModal(false);
  };

  const confirmOut = () => {
    const runsToAdd = parseInt(outRuns || "0", 10);

    let finalRuns = runs + runsToAdd;
    const updatedWickets = wickets + 1;

    // ✅ APPLY SUPER OVER PENALTY FIRST
    if (isSuperOverActive()) {
      if (inning === 1) {
        finalRuns = finalRuns - 5;
        if (finalRuns < 0) finalRuns = 0;
      } else if (inning === 2 && target) {
        setTarget((prev) => {
          if (!prev) return prev;
          const newTarget = prev - 5;
          return newTarget < 1 ? 1 : newTarget;
        });
      }
    }

    // ✅ NOW SET FINAL STATE ONCE
    setRuns(finalRuns);
    setWickets(updatedWickets);

    // ✅ STORE HISTORY
    setHistory((prev) => [
      ...prev,
      {
        type: "out",
        runs: runsToAdd,
        isSuperOver: isSuperOverActive(),
      },
    ]);

    setShowOutModal(false);
    setOutRuns("");

    // ✅ MATCH END LOGIC
    if (updatedWickets === wicketsLimit) {
      if (inning === 1) {
        setTarget(finalRuns + 1);
        setFirstInningScore({
          runs: finalRuns,
          wickets: updatedWickets,
        });
        setShowInningsSummary(true);
      } else {
        setShowMatchSummary(true);
      }
    } else {
      nextBall(finalRuns);
    }
  };

  const nextBall = (latestRuns?: number) => {
    const currentRuns = latestRuns ?? runs;
    if (inning === 2 && target && currentRuns >= target) {
      setShowMatchSummary(true);
      return;
    }
    if (currentBall + 1 === totalBalls) {
      if (inning === 1) {
        setFirstInningScore({
          runs: currentRuns,
          wickets: wickets,
        });
        setTarget(currentRuns + 1);
        setShowInningsSummary(true);
      } else {
        if (target && currentRuns === target - 1) {
          setShowMatchSummary(true);
        } else {
          setShowMatchSummary(true);
        }
        // alert("Match Finished!");
      }
    } else {
      setCurrentBall((prev) => prev + 1);
    }
  };

  const startSecondInning = () => {
    setShowInningsSummary(false);
    resetForSecondInning();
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

    if (runsNeeded <= 0) return "Chasing Team Won 🎉";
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
    // setIsMatchOver(true)
    setShowInningsSummary(false);
    setShowMatchSummary(false);

    setFirstInningScore({ runs: 0, wickets: 0 });

    setIsSuperOverEnabled(false);
    setSuperOverNumber(null);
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

  const isSuperOverActive = () => {
    if (!isSuperOverEnabled || !superOverNumber) return false;

    const currentOver = Math.floor(currentBall / 6) + 1; // 1-based
    return currentOver === superOverNumber;
  };

  const runRate = () => {
    if (currentBall === 0) return "0.00";
    return ((runs * 6) / currentBall).toFixed(2);
  };

  const undoLastBall = () => {
    if (history.length === 0) return;

    const last = history[history.length - 1];

    // ✅ reverse runs (this already includes doubled runs if super over)
    setRuns((prev) => prev - last.runs);

    // ✅ reverse wicket
    if (last.type === "out") {
      setWickets((prev) => prev - 1);
    }

    // ✅ remove last history
    setHistory((prev) => prev.slice(0, -1));

    // ✅ reverse ball (only for legal delivery)
    const isLegal = last.type !== "NB" && last.type !== "WD";

    if (isLegal) {
      setCurrentBall((prev) => Math.max(prev - 1, 0));
    }

    // 🔥 SUPER OVER PENALTY UNDO
    if (last.type === "out" && last.isSuperOver) {
      if (inning === 1) {
        // restore runs
        setRuns((prev) => prev + 5);
      } else if (inning === 2 && target) {
        // restore target
        setTarget((prev) => (prev ? prev + 5 : prev));
      }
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
    let currentOver: any[] = [];
    let legalBallCount = 0;

    history.forEach((ball) => {
      currentOver.push(ball);

      // ✅ count only legal deliveries
      const isLegal = ball.type !== "NB" && ball.type !== "WD";

      if (isLegal) {
        legalBallCount++;
      }

      // ✅ complete over only on 6 legal balls
      if (legalBallCount === 6) {
        overs.push(currentOver);
        currentOver = [];
        legalBallCount = 0;
      }
    });

    // push remaining balls
    if (currentOver.length > 0) {
      overs.push(currentOver);
    }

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
          <View style={styles.superOverRow}>
  <Text style={styles.label}>Super Over</Text>

  <Switch
    value={isSuperOverEnabled}
    onValueChange={setIsSuperOverEnabled}
  />

  {isSuperOverEnabled && (
    <>
      <Text style={[styles.label, { marginLeft: 10 }]}>
        Which Over:
      </Text>

      <TextInput
        value={superOverNumber?.toString() || ""}
        onChangeText={(val) => setSuperOverNumber(parseInt(val))}
        keyboardType="numeric"
        style={styles.superOverInput}
      />
    </>
  )}
</View>

          <Pressable style={styles.startBtn} onPress={startMatch}>
            <Text style={styles.startBtnText}>Start Match</Text>
          </Pressable>
        </View>
        {/* </View> */}
      </LinearGradient>
    );
  }

  let legalBallCount = 0;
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

      {isSuperOverActive() && (
        <Text style={{ color: "yellow", fontWeight: "bold" }}>
          SUPER OVER ACTIVE 🔥
        </Text>
      )}
      <Text style={styles.ballHistory}>Ball History:</Text>
      {/* <View style={{ marginTop: 20 }}> */}
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          flexDirection: "row",
          // alignItems: "center",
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
            } else if (h.type === "NB") {
              bgColor = "#ff9800"; // orange
              textColor = "#fff";
              fontWeight = "bold";
            } else if (h.type === "WD") {
              bgColor = "#8e24aa"; // purple
              textColor = "#fff";
              fontWeight = "bold";
            } else if (h.type === "B") {
              bgColor = "#6d4c41"; // brown
              textColor = "#fff";
            } else {
              // normal runs (0,1,2,3)
              if (h.runs === 0) bgColor = "#bdbdbd";
              else if (h.runs === 1 || 2 || 3) bgColor = "#42a5f5";
              // else if (h.runs === 2) bgColor = "#64b5f6";
              // else if (h.runs === 3) bgColor = "#42a5f5";
            }

            const isLegal = h.type !== "NB" && h.type !== "WD";

            if (isLegal) {
              legalBallCount++;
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
                  </Text>
                </View>
                {isLegal && legalBallCount % 6 === 0 && (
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

      <Modal visible={showInningsSummary} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>1st Innings Complete</Text>

            <Text style={styles.summaryText}>
              Score: {firstInningScore.runs}/{firstInningScore.wickets}
            </Text>

            <Text style={styles.summaryText}>Target: {target}</Text>

            <Pressable style={styles.modalBtn} onPress={startSecondInning}>
              <Text style={styles.modalBtnText}>Start 2nd Innings</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <Modal visible={showMatchSummary} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Match Summary</Text>

            <Text style={styles.summaryText}>
              1st Innings: {firstInningScore.runs}/{firstInningScore.wickets}
            </Text>

            <Text style={styles.summaryText}>
              2nd Innings: {runs}/{wickets}
            </Text>

            <Text style={styles.summaryHighlight}>
              {runs >= target
                ? "Chasing Team Won 🎉"
                : runs === target - 1
                ? "Match Tied 🤝"
                : "Defending Team Won 🏆"}
            </Text>

            <Pressable style={styles.modalBtn} onPress={resetMatch}>
              <Text style={styles.modalBtnText}>Reset Match</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
      {/* </View> */}
    </LinearGradient>
  );
}
