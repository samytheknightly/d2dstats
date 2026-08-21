import { Pressable, PressableProps, Text } from "react-native";

interface ButtonProps extends PressableProps {
  text: string,
  style?: object;
}

export default function Button({ text, style, ...props }: ButtonProps) {
  return (
    <Pressable style={{ backgroundColor: "#181818", padding: 8, ...style }} {...props}>
      <Text style={{ color: "#f0f0f0", fontSize: 24 }}>{text}</Text>
    </Pressable>
  );
}
