// How things arrive (the "feel alive" pass, 16 Oct 2026). Three entrances, all on React
// Native's own Animated, all inside ~250 ms, all instant under Reduce Motion (lib/motion.ts):
//
//   * Rise — a list's cards fade and rise in, a little staggered. Once, when each mounts:
//     a refresh that keeps the same keys moves nothing.
//   * Pop — the pin's moment: a small spring as "You're pinned" lands.
//   * Arrive — a new message slides in from its own side: mine from the right, theirs from
//     the left.
import { useIsFocused } from "expo-router";
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { Animated, PanResponder, useWindowDimensions, type StyleProp, type ViewStyle } from "react-native";
import { EASE_OUT, NATIVE_DRIVER, RISE_MS, RISE_PX, STAGGER_MAX, STAGGER_MS, SWIPE_BACK_EDGE, SWIPE_BACK_MS, TAB_FADE_FROM, TAB_FADE_MS, useReduceMotion } from "@/lib/motion";

// F1 (#19, the black screen after fast tab switches, iOS with Reduce Motion off).
//
// **Why the navigator no longer fades the tabs.** The tab view ran every switch as ONE
// Animated.parallel over all four tabs' opacity, on the native driver, with Animated's
// default stopTogether. A switch that began while the last was still running stopped that
// whole earlier group partway, and on iOS a native-driven opacity lives only on the native
// side, so the next React commit of the scene could write back the JavaScript side's stale
// value. The web, where Animated has no native driver, never showed it: the same switching
// in Chrome (check:tabs) was always drawn.
//
// So the tabs switch with no navigator animation (two states: shown or detached, nothing in
// between), and each tab fades itself in here when it gains focus: on the JavaScript driver
// (no second copy of the value to disagree), from TAB_FADE_FROM rather than from nothing, and
// set back to fully drawn whenever it is interrupted, blurred or done. **At rest a tab is
// always at 1.** Instant under Reduce Motion. S46 and S70 hold it.
export function TabScene({ children }: { children: ReactNode }) {
  const reduce = useReduceMotion();
  const focused = useIsFocused();
  const v = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (!focused || reduce) {
      v.stopAnimation();
      v.setValue(1);
      return;
    }
    v.setValue(TAB_FADE_FROM);
    const a = Animated.timing(v, { toValue: 1, duration: TAB_FADE_MS, easing: EASE_OUT, useNativeDriver: false });
    a.start(() => v.setValue(1));
    return () => {
      a.stop();
      v.setValue(1);
    };
  }, [focused, reduce, v]);
  return <Animated.View style={{ flex: 1, opacity: v }}>{children}</Animated.View>;
}

// `animate` is read once, at mount: false mounts already in place.
function useEntrance(run: (v: Animated.Value) => Animated.CompositeAnimation, animate = true): Animated.Value {
  const reduce = useReduceMotion();
  const still = reduce || !animate;
  const v = useRef(new Animated.Value(still ? 1 : 0)).current;
  useEffect(() => {
    if (still) {
      v.setValue(1);
      return;
    }
    const a = run(v);
    a.start();
    return () => a.stop();
    // Once, on mount: an entrance is not replayed when the props change.
  }, []);
  return v;
}

export function Rise({ index = 0, children, style }: { index?: number; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const v = useEntrance((x) =>
    Animated.timing(x, { toValue: 1, duration: RISE_MS, delay: Math.min(index, STAGGER_MAX) * STAGGER_MS, easing: EASE_OUT, useNativeDriver: NATIVE_DRIVER }),
  );
  return (
    <Animated.View style={[style, { opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [RISE_PX, 0] }) }] }]}>
      {children}
    </Animated.View>
  );
}

export function Pop({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const v = useEntrance((x) => Animated.spring(x, { toValue: 1, speed: 18, bounciness: 10, useNativeDriver: NATIVE_DRIVER }));
  return (
    <Animated.View
      style={[
        style,
        {
          opacity: v.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0, 1, 1] }),
          transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.88, 1] }) }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

// Always the wrapper, so a bubble is never remounted when it stops being new; `animate`
// decides at mount whether it slides.
export function Arrive({ fromRight, animate, children }: { fromRight: boolean; animate: boolean; children: ReactNode }) {
  const v = useEntrance((x) => Animated.timing(x, { toValue: 1, duration: RISE_MS, easing: EASE_OUT, useNativeDriver: NATIVE_DRIVER }), animate);
  return (
    <Animated.View
      style={{ opacity: v, transform: [{ translateX: v.interpolate({ inputRange: [0, 1], outputRange: [fromRight ? 16 : -16, 0] }) }] }}
    >
      {children}
    </Animated.View>
  );
}

// **F5 (Build 23 walk): swipe back from an event, on iOS, inside the tabs.** A stacked screen
// has the phone's own gesture; an event (A9) lives inside the tabs, so it has none, and Alex
// swiped and nothing happened. A drag that starts at the left edge and travels right moves
// the page with the finger; let go past a third of the width (or flicked), it slides out and
// goes back, otherwise it settles. JavaScript driver, at most 250 ms; under Reduce Motion the
// page does not move, and the same release goes back at once.
export function EdgeSwipeBack({ onBack, children }: { onBack: () => void; children: ReactNode }) {
  const reduce = useReduceMotion();
  const { width } = useWindowDimensions();
  const x = useRef(new Animated.Value(0)).current;
  const back = useRef(onBack);
  back.current = onBack;
  const responder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponderCapture: (_e, g) => g.x0 <= SWIPE_BACK_EDGE && g.dx > 8 && Math.abs(g.dy) < g.dx,
        onPanResponderMove: (_e, g) => {
          if (!reduce) x.setValue(Math.max(0, g.dx));
        },
        onPanResponderRelease: (_e, g) => {
          if (!(g.dx > width / 3 || (g.dx > 30 && g.vx > 0.5))) {
            if (reduce) x.setValue(0);
            else Animated.timing(x, { toValue: 0, duration: SWIPE_BACK_MS, easing: EASE_OUT, useNativeDriver: false }).start();
            return;
          }
          const done = () => {
            back.current();
            // Back at rest once the list is in front, so the page is drawn next time it opens.
            setTimeout(() => x.setValue(0), SWIPE_BACK_MS);
          };
          if (reduce) return done();
          Animated.timing(x, { toValue: width, duration: SWIPE_BACK_MS, easing: EASE_OUT, useNativeDriver: false }).start(done);
        },
        onPanResponderTerminate: () => x.setValue(0),
      }),
    [reduce, width, x],
  );
  return (
    <Animated.View style={{ flex: 1, transform: [{ translateX: x }] }} {...responder.panHandlers}>
      {children}
    </Animated.View>
  );
}
