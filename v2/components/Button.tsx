import { Href, Link } from "expo-router";
import React from "react";
import { Pressable, PressableProps, StyleSheet, Text } from "react-native";

interface ButtonProps extends PressableProps {
  children: React.ReactNode,
  style?: object,
  noStyles?: boolean,
  textStyle?: object;
};

export const Button = ({ children, style, noStyles = false, textStyle, ...props }: ButtonProps) => {
  return (
    <Pressable style={noStyles ? style : { ...styles.container, ...style }} {...props}>
      <Text style={{ ...styles.text, ...textStyle }}>{children}</Text>
    </Pressable>
  );
};

interface LinkProps {
  children: React.ReactNode,
  href: Href,
  style?: object,
  textStyle?: object;
}

export const MyLink = ({ children, href, style, textStyle, ...props }: LinkProps) => {
  return (
    <Link href={href} style={{ ...styles.container, ...style }} {...props}>
      <Text style={{ ...styles.text, ...textStyle }}>{children}</Text>
    </Link>
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: "#181818", padding: 12 },
  text: { color: "#f0f0f0", fontSize: 24 }
});
