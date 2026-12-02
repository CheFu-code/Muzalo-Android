import Animated, { useReducedMotion } from "react-native-reanimated";
import {
    useMuzaloTheme,
    palettes,
    type MuzaloTheme,
    spacing,
    radius,
    typeScale,
} from "@/constants/tokens";
import { NativeIcon as Ionicons } from "@/components/native-icon";
import { useBackNavigation } from "@/hooks/useBackNavigation";
import React, { ComponentProps, ReactNode, useState } from "react";
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    View,
    ViewStyle,
} from "react-native";
import { Image } from "expo-image";
import { SafeAreaView } from "react-native-safe-area-context";
import { GestureDetector, Pressable } from "react-native-gesture-handler";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type AppIcon = ComponentProps<typeof Ionicons>["name"];

export function Screen({
    children,
    edges,
}: {
    children: ReactNode;
    edges?: ComponentProps<typeof SafeAreaView>["edges"];
}) {
    const ui = useUi();
    return (
        <SafeAreaView
            edges={edges ?? ["top", "left", "right"]}
            style={ui.screen}
        >
            {children}
        </SafeAreaView>
    );
}

export function IconButton({
    icon,
    label,
    onPress,
    active,
    disabled,
    color,
    style,
}: {
    icon: AppIcon;
    label: string;
    onPress: () => void;
    active?: boolean;
    disabled?: boolean;
    color?: string;
    style?: ViewStyle;
}) {
    const c = useMuzaloTheme();
    const ui = useUi();
    const reducedMotion = useReducedMotion();
    const [pressed, setPressed] = useState(false);
    return (
        <AnimatedPressable
            accessibilityRole="button"
            accessibilityLabel={label}
            accessibilityState={{ disabled, selected: active }}
            disabled={disabled}
            onPress={onPress}
            hitSlop={4}
            onPressIn={() => setPressed(true)}
            onPressOut={() => setPressed(false)}
            style={[
                ui.iconButton,
                {
                    transitionProperty: "opacity",
                    transitionDuration: reducedMotion ? 0 : 100,
                },
                active && { backgroundColor: c.accentSoft },
                disabled && { opacity: 0.4 },
                style,
                pressed && !disabled && { opacity: 0.7 },
            ]}
        >
            <Ionicons
                name={icon}
                size={22}
                color={color ?? (active ? c.accent : c.text)}
            />
        </AnimatedPressable>
    );
}

export function ScreenHeader({
    title,
    right,
    onBack,
    close = false,
    dragGesture,
}: {
    title: string;
    right?: ReactNode;
    onBack?: () => void;
    close?: boolean;
    dragGesture?: ComponentProps<typeof GestureDetector>["gesture"];
}) {
    const ui = useUi();
    const goBack = useBackNavigation(onBack);
    const heading = (
        <Text
            accessibilityLabel={title}
            accessibilityRole="header"
            style={ui.headerTitle}
        >
            {title}
        </Text>
    );
    return (
        <View style={ui.header}>
            <IconButton
                icon={close ? "chevron-down" : "chevron-back"}
                label={close ? "Close screen" : "Go back"}
                onPress={goBack}
            />
            {dragGesture ? (
                <GestureDetector gesture={dragGesture}>
                    <View
                        collapsable={false}
                        style={{
                            flex: 1,
                            minWidth: 0,
                            minHeight: 44,
                            flexDirection: "row",
                            alignItems: "center",
                        }}
                    >
                        {heading}
                    </View>
                </GestureDetector>
            ) : (
                heading
            )}
            <View style={{ minWidth: 44, alignItems: "flex-end" }}>
                {right}
            </View>
        </View>
    );
}

export function ActionButton({
    label,
    onPress,
    icon,
    variant = "primary",
    disabled,
    loading,
}: {
    label: string;
    onPress: () => void;
    icon?: AppIcon;
    variant?: "primary" | "secondary" | "danger";
    disabled?: boolean;
    loading?: boolean;
}) {
    const c = useMuzaloTheme();
    const ui = useUi();
    const foreground =
        variant === "primary"
            ? c.onAccent
            : variant === "danger"
              ? c.danger
              : c.text;
    const reducedMotion = useReducedMotion();
    const [pressed, setPressed] = useState(false);
    return (
        <AnimatedPressable
            accessibilityRole="button"
            accessibilityLabel={label}
            accessibilityState={{
                disabled: disabled || loading,
                busy: loading,
            }}
            disabled={disabled || loading}
            onPress={onPress}
            onPressIn={() => setPressed(true)}
            onPressOut={() => setPressed(false)}
            style={[
                ui.button,
                {
                    transitionProperty: "opacity",
                    transitionDuration: reducedMotion ? 0 : 100,
                },
                {
                    backgroundColor:
                        variant === "primary"
                            ? c.accent
                            : variant === "danger"
                              ? c.dangerSoft
                              : c.surface,
                    borderColor: variant === "primary" ? c.accent : c.border,
                },
                (disabled || loading) && { opacity: 0.5 },
                pressed && !disabled && !loading && { opacity: 0.8 },
            ]}
        >
            {loading ? (
                <ActivityIndicator color={foreground} size="small" />
            ) : icon ? (
                <Ionicons name={icon} size={20} color={foreground} />
            ) : null}
            <Text
                style={{
                    color: foreground,
                    fontSize: 16,
                    fontWeight: "700",
                    flexShrink: 1,
                    textAlign: "center",
                }}
            >
                {label}
            </Text>
        </AnimatedPressable>
    );
}

export function SearchField({
    value,
    onChangeText,
    placeholder = "Search music",
    inputRef,
    containerStyle,
}: {
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    inputRef?: ComponentProps<typeof TextInput>["ref"];
    containerStyle?: ViewStyle;
}) {
    const c = useMuzaloTheme();
    const ui = useUi();
    const [focused, setFocused] = useState(false);
    return (
        <View
            style={[
                {
                    width: "100%",
                    maxWidth: 760,
                    alignSelf: "center",
                    paddingHorizontal: 20,
                    paddingVertical: 12,
                },
                containerStyle,
            ]}
        >
            <View
                style={[
                    ui.search,
                    { borderColor: focused ? c.accent : c.controlBorder },
                ]}
            >
                <Ionicons name="search-outline" size={19} color={c.muted} />
                <TextInput
                    ref={inputRef}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    keyboardAppearance={c.dark ? "dark" : "light"}
                    accessibilityLabel={placeholder}
                    value={value}
                    onChangeText={onChangeText}
                    autoCorrect={false}
                    returnKeyType="search"
                    placeholder={placeholder}
                    placeholderTextColor={c.muted}
                    selectionColor={c.accent}
                    style={{
                        flex: 1,
                        minWidth: 0,
                        color: c.text,
                        fontSize: 16,
                        minHeight: 48,
                        paddingHorizontal: 10,
                        paddingVertical: 12,
                    }}
                />
                {value.length > 0 && (
                    <IconButton
                        icon="close-circle"
                        label="Clear search"
                        onPress={() => onChangeText("")}
                        color={c.muted}
                    />
                )}
            </View>
        </View>
    );
}

export function FormField({
    label,
    style,
    ...props
}: TextInputProps & { label: string }) {
    const c = useMuzaloTheme();
    const ui = useUi();
    const [focused, setFocused] = useState(false);
    return (
        <View style={{ gap: 8 }}>
            <Text style={ui.label}>{label}</Text>
            <TextInput
                keyboardAppearance={c.dark ? "dark" : "light"}
                accessibilityLabel={label}
                placeholderTextColor={c.muted}
                selectionColor={c.accent}
                {...props}
                onFocus={(event) => {
                    setFocused(true);
                    props.onFocus?.(event);
                }}
                onBlur={(event) => {
                    setFocused(false);
                    props.onBlur?.(event);
                }}
                style={[
                    ui.input,
                    props.multiline && {
                        minHeight: 120,
                        textAlignVertical: "top",
                    },
                    style,
                    { borderColor: focused ? c.accent : c.controlBorder },
                ]}
            />
        </View>
    );
}

export function Artwork({
    uri,
    size = 128,
    round = false,
    icon = "musical-notes-outline",
}: {
    uri?: string | null;
    size?: number;
    round?: boolean;
    icon?: AppIcon;
}) {
    const c = useMuzaloTheme();
    const [failed, setFailed] = useState<string | null>(null);
    return (
        <View
            style={{
                width: size,
                height: size,
                borderRadius: round ? size / 2 : Math.min(12, size / 6),
                borderCurve: "continuous",
                borderWidth: 1,
                borderColor: c.border,
                overflow: "hidden",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: c.accentSoft,
            }}
        >
            {uri && uri !== failed ? (
                <Image
                    source={{ uri }}
                    onError={() => setFailed(uri)}
                    style={{ width: size, height: size }}
                    contentFit="cover"
                    recyclingKey={uri}
                />
            ) : (
                <Ionicons
                    name={icon}
                    size={Math.min(size * 0.4, 64)}
                    color={c.accent}
                />
            )}
        </View>
    );
}

export function SongHeading({
    title,
    artist,
    coverArt,
}: {
    title?: string;
    artist?: string | null;
    coverArt?: string | null;
}) {
    const c = useMuzaloTheme();
    const ui = useUi();
    return (
        <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
            <Artwork uri={coverArt} size={60} />
            <View style={{ flex: 1, minWidth: 0 }}>
                <Text
                    numberOfLines={2}
                    style={{ color: c.text, fontSize: 17, fontWeight: "600" }}
                >
                    {title || "Unknown title"}
                </Text>
                <Text numberOfLines={1} style={[ui.muted, { marginTop: 5 }]}>
                    {artist || "Unknown artist"}
                </Text>
            </View>
        </View>
    );
}

export function EmptyState({
    title,
    message,
    icon = "musical-notes-outline",
}: {
    title: string;
    message?: string;
    icon?: AppIcon;
}) {
    const c = useMuzaloTheme();
    const ui = useUi();
    return (
        <View
            style={{
                alignItems: "center",
                paddingHorizontal: 28,
                paddingVertical: 44,
            }}
        >
            <View
                style={{
                    width: 68,
                    height: 68,
                    borderRadius: 22,
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: c.accentSoft,
                    marginBottom: 18,
                }}
            >
                <Ionicons name={icon} size={30} color={c.accent} />
            </View>
            <Text
                style={{
                    color: c.text,
                    fontSize: 19,
                    fontWeight: "600",
                    textAlign: "center",
                }}
            >
                {title}
            </Text>
            {message && (
                <Text
                    style={[
                        ui.body,
                        { color: c.muted, textAlign: "center", marginTop: 8 },
                    ]}
                >
                    {message}
                </Text>
            )}
        </View>
    );
}

export function DetailRow({ label, value }: { label: string; value: string }) {
    const c = useMuzaloTheme();
    const ui = useUi();
    return (
        <View
            style={{
                paddingVertical: 12,
                gap: 5,
                borderBottomWidth: StyleSheet.hairlineWidth,
                borderBottomColor: c.border,
            }}
        >
            <Text style={ui.label}>{label}</Text>
            <Text selectable style={ui.body}>
                {value}
            </Text>
        </View>
    );
}

const createUi = (c: MuzaloTheme) =>
    StyleSheet.create({
        screen: { flex: 1, backgroundColor: c.background },
        content: {
            width: "100%",
            maxWidth: 640,
            alignSelf: "center",
            padding: spacing.xl,
            paddingBottom: 40,
            gap: spacing.xl,
        },
        card: {
            padding: 16,
            backgroundColor: c.surface,
            borderRadius: radius.surface,
            borderCurve: "continuous",
            borderWidth: 1,
            borderColor: c.border,
        },
        header: {
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            paddingHorizontal: 12,
            paddingVertical: 8,
        },
        headerTitle: {
            flex: 1,
            color: c.text,
            fontSize: 17,
            fontWeight: "600",
            textAlign: "center",
        },
        iconButton: {
            width: 48,
            height: 48,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: radius.control,
        },
        button: {
            minHeight: 48,
            paddingHorizontal: 16,
            paddingVertical: 12,
            borderRadius: radius.control,
            borderCurve: "continuous",
            borderWidth: 1,
            flexDirection: "row",
            gap: 8,
            alignItems: "center",
            justifyContent: "center",
        },
        search: {
            flexDirection: "row",
            alignItems: "center",
            paddingLeft: 14,
            backgroundColor: c.surface,
            borderRadius: radius.control,
            borderWidth: 1,
            borderColor: c.border,
        },
        input: {
            minHeight: 50,
            padding: 14,
            color: c.text,
            fontSize: 16,
            lineHeight: 24,
            borderRadius: radius.control,
            backgroundColor: c.surface,
            borderWidth: 1,
            borderColor: c.border,
        },
        title: {
            color: c.text,
            fontSize: typeScale.title,
            fontWeight: "700",
            letterSpacing: -0.5,
        },
        body: { color: c.text, fontSize: typeScale.body, lineHeight: 24 },
        muted: {
            color: c.muted,
            fontSize: typeScale.secondary,
            lineHeight: 22,
        },
        label: {
            color: c.muted,
            fontSize: typeScale.label,
            lineHeight: 20,
            fontWeight: "500",
        },
    });

const themedStyles = {
    light: createUi(palettes.light),
    dark: createUi(palettes.dark),
};
export function useUi() {
    const theme = useMuzaloTheme();
    return themedStyles[theme.dark ? "dark" : "light"];
}
