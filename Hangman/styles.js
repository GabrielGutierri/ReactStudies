import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f8f9fa",
        padding: 20
      },
      hangmanContainer: {
        alignItems: "center",
        marginBottom: 30,
        width: "100%", // Sets a width for the container
        maxHeight: "50%", // Limits the height to half the screen
        overflow: "hidden", // Ensures the image does not overflow the container
      },
      hangmanImage: {
        width: "100%", // Makes the image fill all available space in the container
        height: "100%",
        resizeMode: "stretch", // Adjusts the image to fit the container
      },
      hangmanText: {
        fontSize: 30,
      },
      wordContainer: {
        marginBottom: 20,
        justifyContent: 'center'
      },
      wordHint:{
        fontSize: 18,
        textAlign: 'center'
      },
      wordText: {
        marginTop: 5,
        fontSize: 24,
        letterSpacing: 5,
        fontWeight: "bold",
        textAlign: 'center'
      },
      keyboardContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
      },
      keyButton: {
        width: 40,
        height: 40,
        margin: 5,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#007bff",
        borderRadius: 5,
      },
      keyText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
      }
  });
 