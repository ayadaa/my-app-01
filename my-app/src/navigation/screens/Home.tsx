import { Button, Text } from '@react-navigation/elements';
import { StyleSheet, View } from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import { FloatingAction } from "react-native-floating-action";
import { useNavigation } from '@react-navigation/native';

const actions = [
  {
    text: "Accessibility",
    icon: <AntDesign name="setting" size={24} color="black" />,
    name: "bt_accessibility",
    position: 1
  }
];

export function Home() {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Text>Home Screen</Text>
      <Text>Open up 'src/App.tsx' to start working on your app!</Text>
      <Button screen="Profile" params={{ user: 'jane' }}>
        Go to Profile
      </Button>
      <Button screen="Settings">Go to Settings</Button>
      <FloatingAction
        actions={actions}
        onPressItem={name => {
          console.log(`selected button: ${name}`);
          navigation.navigate('Settings' as never)
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
});
