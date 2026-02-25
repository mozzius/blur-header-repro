import {
  createStaticNavigation,
  StaticParamList,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { Home } from "./screens/Home";
import { Detail } from "./screens/Detail";

const RootStack = createNativeStackNavigator({
  screens: {
    Home: {
      screen: Home,
    },
    Detail: {
      screen: Detail,
      options: {
        title: "Detail (Normal Header)",
        headerTransparent: true,
        headerBackButtonDisplayMode: "minimal",
      },
    },
  },
});

export const Navigation = createStaticNavigation(RootStack);

type RootStackParamList = StaticParamList<typeof RootStack>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
