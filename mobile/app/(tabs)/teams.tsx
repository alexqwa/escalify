import { Feather } from "@expo/vector-icons";
import clsx from "clsx";
import {
  FlatList,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const data = [
  { id: 0, title: "Alexandre", daysOff: [1, 3] },
  { id: 1, title: "Lucas", daysOff: [2, 2] },
  { id: 2, title: "Pedro", daysOff: [0, 5] },
  { id: 3, title: "Henrique", daysOff: [3, 6] },
  { id: 4, title: "Henrique", daysOff: [3, 6] },
  { id: 5, title: "Henrique", daysOff: [3, 6] },
  { id: 6, title: "Henrique", daysOff: [3, 6] },
];

export default function Teams() {
  const insets = useSafeAreaInsets();

  return (
    <>
      <StatusBar barStyle={"dark-content"} />
      <View
        className="flex-1 px-6 items-center"
        style={{ marginTop: insets.top }}
      >
        <View className="gap-3 items-center mt-24">
          <Text className="text-2xl font-lexend_400 opacity-80">
            Colaboradores ativos
          </Text>
          <Text className="text-4xl font-lexend_700">{data.length}</Text>
          <TouchableOpacity
            activeOpacity={0.7}
            className="px-4 py-2 mt-6 rounded-full bg-black items-center flex-row gap-2"
          >
            <Feather name="plus" size={18} color="#fff" />
            <Text
              allowFontScaling={false}
              className="text-white font-lexend_400 text-sm"
            >
              Colaborador
            </Text>
          </TouchableOpacity>
        </View>
        <View className="flex-1 w-full mt-14">
          <Text className="text-xl opacity-80 font-lexend_500 mb-4">
            Colaboradores
          </Text>
          <FlatList
            data={data}
            keyExtractor={(item) => String(item.id)}
            contentContainerStyle={{ flex: 1 }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => {
              const first = index === 0;
              const last = index === data.length - 1;

              return (
                <TouchableOpacity
                  activeOpacity={0.7}
                  className={clsx(
                    "bg-zinc-200/80 py-5 px-6 flex-row justify-between items-center",
                    {
                      ["rounded-t-2xl"]: first,
                      ["rounded-b-2xl"]: last,
                      ["border-b border-zinc-300"]: !last,
                    },
                  )}
                >
                  <Text
                    allowFontScaling={false}
                    className="font-lexend_500 text-black text-base"
                  >
                    {item.title}
                  </Text>
                  <Feather name="chevron-right" size={20} />
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </View>
    </>
  );
}
