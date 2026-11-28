import { Feather } from "@expo/vector-icons";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import profileImg from "@/src/assets/profile.png";
export function Header() {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="bg-white w-full px-6"
      style={{ paddingTop: insets.top, paddingBottom: 24 }}
    >
      <View className="flex-row items-center justify-between mt-6">
        <View className="flex-row items-center gap-3">
          <Image source={profileImg} className="rounded-full size-12" />
          <Text allowFontScaling={false} className="text-base font-lexend_500">
            Alexandre
          </Text>
        </View>
        <TouchableOpacity activeOpacity={0.5}>
          <Feather name="bell" size={20} color="#000" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
