import { Feather } from "@expo/vector-icons";
import { Image, Text, TouchableOpacity, View } from "react-native";

import ilustraImg from "../src/assets/ilustra.png";

export default function New() {
  return (
    <View className="flex-1 items-center justify-center gap-10 px-10">
      <Text
        allowFontScaling={false}
        className="text-center text-black text-4xl font-lexend_700 leading-snug"
      >
        Gerencie{"\n"}suas escalas de{"\n"}forma fácil
      </Text>
      <Image source={ilustraImg} />
      <Text
        allowFontScaling={false}
        className="text-base font-lexend_400 text-black text-center opacity-65"
      >
        Não tenha mais dores de cabeça com escalas. Nós cuidamos de tudo para
        você com agilidade e praticidade.
      </Text>
      <TouchableOpacity
        activeOpacity={0.7}
        className="size-20 rounded-3xl bg-black items-center justify-center"
      >
        <Feather name="chevron-right" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}
