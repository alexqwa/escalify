import Feather from "@expo/vector-icons/Feather";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Text, TouchableOpacity, View } from "react-native";

const CustomBottomTabs: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  function getIconByRouteName(routeName: string, color: string) {
    switch (routeName) {
      case "index":
        return <Feather name="home" size={18} color={color} />;
      case "teams":
        return <Feather name="users" size={18} color={color} />;
      case "schedules":
        return <Feather name="archive" size={18} color={color} />;
    }
  }

  return (
    <View className="flex-row gap-4 max-w-[85%] self-center bottom-12">
      <View className="flex-row bg-white flex-1 h-[70px] self-center rounded-3xl justify-center px-3 items-center">
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
                ? options.title
                : route.name;

          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: "tabLongPress",
              target: route.key,
            });
          };

          return (
            <TouchableOpacity
              key={route.key}
              activeOpacity={1}
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarButtonTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={{ flex: 1, height: "100%" }}
              className="flex-col items-center justify-center"
            >
              {getIconByRouteName(
                route.name,
                isFocused ? "#000000" : "#999999",
              )}
              <Text
                allowFontScaling={false}
                className="text-sm font-lexend_500"
                style={{ color: isFocused ? "#000000" : "#999999" }}
              >
                {label as string}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => navigation.navigate("new")}
        className="w-[84px] h-[70px] bg-black rounded-3xl items-center justify-center"
      >
        <Feather name="plus-circle" size={18} color="#fff" />
        <Text
          allowFontScaling={false}
          className="text-sm text-white font-lexend_500"
        >
          Escala
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export { CustomBottomTabs };
