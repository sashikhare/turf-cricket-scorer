import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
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
    borderRadius: 20,
    // borderBottomLeftRadius: 20,
    // borderBottomRightRadius: 20,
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

  ballHistory: {
    color: "#000",
    fontSize: 20,
    fontWeight: "bold",
    margin: 10,
  },

  summaryText: {
    color: "#ccc",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 8,
  },

  summaryHighlight: {
    color: "#4caf50",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 12,
  },

  superOverRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  superOverInput: {
    borderWidth: 1,
    borderColor: "#333",
    backgroundColor: "#1a1a1a",
    color: "#fff",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginLeft: 8,
    width: 60,
    textAlign: "center",
  },
});
