import React from "react";
import { Tabs } from "expo-router";
import { CustomBottomTabs } from "@/src/components/CustomBottomTabs";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomBottomTabs {...props} />}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Início",
          tabBarLabelPosition: "below-icon",
        }}
      />
      <Tabs.Screen
        name="schedules"
        options={{
          title: "Escalas",
          tabBarLabelPosition: "below-icon",
        }}
      />
      <Tabs.Screen
        name="teams"
        options={{
          title: "Time",
          tabBarLabelPosition: "below-icon",
        }}
      />
    </Tabs>
  );
}
