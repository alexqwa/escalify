import { StatusBar, View } from "react-native";

import { Header } from "@/src/components/Header";

export default function Home() {
  return (
    <>
      <StatusBar barStyle={"dark-content"} />
      <Header />
      <View className="flex-1 items-center px-6">
        
      </View>
    </>
  );
}
