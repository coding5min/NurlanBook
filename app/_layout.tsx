
import { Drawer } from "expo-router/drawer";

export default function Layout(){
  return(
    <Drawer
      screenOptions={{
        headerStyle: {
          backgroundColor: "#0f172a",
        },
        headerTintColor: "#22c55e",
    
        drawerStyle: {
          backgroundColor: "#111827",
          width: 260,
        },
    
        drawerActiveTintColor: "#22c55e",
        drawerInactiveTintColor: "#94a3b8",
      }}
    >
      <Drawer.Screen
        name="index"
        options={{ title:"ДОБРО ПОЖАЛОВАТЬ В NurlanBook" }}
      />
      <Drawer.Screen
        name="search"
        options={{ title:"искать друга/знакомого" }}
      />
    </Drawer>
  )
}
