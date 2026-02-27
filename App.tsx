import { StatusBar } from "expo-status-bar";
import { Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import "./global.css";

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 items-center justify-center bg-white">
        <Text className="text-xl font-bold mb-2">Nativewind Example</Text>
        <Text className="text-sm text-gray-500">
          Expo SDK 54 / Nativewind 4.2.2
        </Text>
        <View className="mt-6 p-4 bg-blue-100 rounded-lg">
          <Text className="text-blue-800">
            Edit App.tsx to reproduce an issue
          </Text>
        </View>
        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
