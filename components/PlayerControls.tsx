import { useMuzaloTheme } from "@/constants/tokens";
import { usePlayerStore } from "@/tools/store/usePlayerStore";
import { NativeIcon } from "@/components/native-icon";
import React, { useEffect, useRef } from "react";
import { Text, TouchableOpacity, View } from "react-native";

type PlayerButtonsProps = {
  classNames?: string;
  iconSize?: number;
  text?: string;
  color?: string;
};

const HOLD_THRESHOLD = 300;
const HOLD_INTERVAL = 200;

export const PlayPauseButton = ({
  classNames,
  iconSize = 30,
  text,
  color,
}: PlayerButtonsProps) => {
  const c = useMuzaloTheme();
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const playPauseMusic = usePlayerStore((s) => s.playPauseMusic);

  const handlePlayPause = async () => {
    await playPauseMusic();
  };

  return (
    <TouchableOpacity
      onPress={handlePlayPause}
      className={classNames}
      style={{
        minWidth: 48,
        minHeight: 48,
        alignItems: "center",
        justifyContent: "center",
      }}
      accessibilityRole="button"
      accessibilityLabel={isPlaying ? "Pause" : "Play"}
    >
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center" }}>
        <NativeIcon
          name={isPlaying ? "pause" : "play"}
          size={iconSize}
          color={color ?? c.text}
          style={{ width: iconSize, textAlign: "center" }}
        />
        {text && (
          <Text style={{ color: color ?? c.text, fontWeight: "600", fontSize: 16, marginLeft: 8 }}>
            {isPlaying ? "Pause" : "Play"}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

export const SkipToLastButton = ({
  classNames,
  iconSize = 30,
}: PlayerButtonsProps) => {
  const c = useMuzaloTheme();
  const playAnotherSongInQueue = usePlayerStore(
    (s) => s.playAnotherSongInQueue
  );
  const handlebackwardPosition = usePlayerStore(
    (s) => s.handlebackwardPosition
  );

  const startRef = useRef<number | null>(null);
  const holdTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const didStartHoldRef = useRef(false);

  useEffect(() => {
    return () => {
      if (holdTimeoutRef.current) clearTimeout(holdTimeoutRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const onPressIn = () => {
    // record start time
    startRef.current = Date.now();
    didStartHoldRef.current = false;

    // schedule starting the repeated interval after the threshold
    holdTimeoutRef.current = setTimeout(() => {
      didStartHoldRef.current = true;
      intervalRef.current = setInterval(() => {
        handlebackwardPosition();
      }, HOLD_INTERVAL);
    }, HOLD_THRESHOLD);
  };

  const onPressOut = () => {
    const now = Date.now();
    const start = startRef.current ?? now;
    const duration = now - start;

    // clear any timers / intervals
    if (holdTimeoutRef.current) {
      clearTimeout(holdTimeoutRef.current);
      holdTimeoutRef.current = null;
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    // if we started the hold behavior, treat as hold -> do nothing more
    if (didStartHoldRef.current) {
      didStartHoldRef.current = false;
      startRef.current = null;
      return;
    }

    // otherwise it's a tap (duration < threshold)
    if (duration < HOLD_THRESHOLD) {
      playAnotherSongInQueue("previous");
    }

    startRef.current = null;
  };

  return (
    <TouchableOpacity
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      className={classNames}
      style={{
        minWidth: 48,
        minHeight: 48,
        alignItems: "center",
        justifyContent: "center",
      }}
      accessibilityRole="button"
      accessibilityLabel="Previous track"
      accessibilityHint="Hold to seek backwards"
      activeOpacity={0.7}
    >
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center" }}>
        <NativeIcon name="play-skip-back" size={iconSize} color={c.text} />
      </View>
    </TouchableOpacity>
  );
};

export const SkipToNextButton = ({
  classNames,
  iconSize = 30,
}: PlayerButtonsProps) => {
  const c = useMuzaloTheme();
  const playAnotherSongInQueue = usePlayerStore(
    (s) => s.playAnotherSongInQueue
  );
  const handleForwardPosition = usePlayerStore((s) => s.handleForwardPosition);

  const startRef = useRef<number | null>(null);
  const holdTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const didStartHoldRef = useRef(false);

  useEffect(() => {
    return () => {
      if (holdTimeoutRef.current) clearTimeout(holdTimeoutRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const onPressIn = () => {
    startRef.current = Date.now();
    didStartHoldRef.current = false;

    holdTimeoutRef.current = setTimeout(() => {
      didStartHoldRef.current = true;
      intervalRef.current = setInterval(() => {
        handleForwardPosition();
      }, HOLD_INTERVAL);
    }, HOLD_THRESHOLD);
  };

  const onPressOut = async () => {
    const now = Date.now();
    const start = startRef.current ?? now;
    const duration = now - start;

    if (holdTimeoutRef.current) {
      clearTimeout(holdTimeoutRef.current);
      holdTimeoutRef.current = null;
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (didStartHoldRef.current) {
      didStartHoldRef.current = false;
      startRef.current = null;
      return;
    }

    if (duration < HOLD_THRESHOLD) {
      await playAnotherSongInQueue("next");
    }

    startRef.current = null;
  };

  return (
    <TouchableOpacity
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      className={classNames}
      style={{
        minWidth: 48,
        minHeight: 48,
        alignItems: "center",
        justifyContent: "center",
      }}
      accessibilityRole="button"
      accessibilityLabel="Next track"
      accessibilityHint="Hold to seek forwards"
      activeOpacity={0.7}
    >
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center" }}>
        <NativeIcon name="play-skip-forward" size={iconSize} color={c.text} />
      </View>
    </TouchableOpacity>
  );
};
export const ShuffleHandler = ({
  classNames,
  iconSize,
}: PlayerButtonsProps) => {
  const c = useMuzaloTheme();
  const shuffle = usePlayerStore((s) => s.shuffle);
  const toggleShuffle = usePlayerStore((s) => s.toggleShuffle);

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel="Shuffle"
      accessibilityState={{ selected: shuffle }}
      onPress={toggleShuffle}
      className={classNames}
      style={{
        minWidth: 48,
        minHeight: 48,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <NativeIcon
        name="shuffle"
        size={iconSize}
        color={shuffle ? c.accent : c.muted}
      />
    </TouchableOpacity>
  );
};

export const RepeatHandler = ({ classNames, iconSize }: PlayerButtonsProps) => {
  const c = useMuzaloTheme();
  const repeat = usePlayerStore((s) => s.repeat);
  const toggleRepeat = usePlayerStore((s) => s.toggleRepeat);

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={"Repeat: " + repeat}
      accessibilityState={{ selected: repeat !== "off" }}
      style={{
        minWidth: 48,
        minHeight: 48,
        alignItems: "center",
        justifyContent: "center",
      }}
      onPress={toggleRepeat}
      className={`relative ${classNames}`}
    >
      <NativeIcon
        name="repeat"
        size={iconSize}
        color={repeat === "off" ? c.muted : c.accent}
      />
      {repeat === "one" && (
        <View
          style={{
            position: "absolute",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 8,
            backgroundColor: c.accent,
            width: 14,
            height: 14,
            top: "50%",
            left: "50%",
            transform: [{ translateX: -7 }, { translateY: -7 }], // centers the circle
          }}
        >
          <Text style={{ fontSize: 10, fontWeight: "700", color: c.onAccent }}>1</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};
