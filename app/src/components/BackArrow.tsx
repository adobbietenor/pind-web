// F5 (Build 23 walk): the way back, drawn the same everywhere it is offered. A9 (an event, back
// to the list you came from), every step of profile setup (A1-A3, A27). A Tap like everything
// you press (S45), 44 pt square (rule 8), named "Back" for VoiceOver.
import { StyleSheet } from "react-native";
import { colors as palette } from "@pind/shared";
import { Icon } from "./Icon";
import { Tap } from "./Tap";

export function BackArrow({ onPress }: { onPress: () => void }) {
  return (
    <Tap accessibilityRole="button" accessibilityLabel="Back" onPress={onPress} style={styles.tap} hitSlop={8}>
      <Icon name="chevronLeft" size={26} color={palette.text} />
    </Tap>
  );
}

const styles = StyleSheet.create({
  tap: { width: 44, height: 44, marginLeft: -12, marginRight: 4, alignItems: "center", justifyContent: "center" },
});
