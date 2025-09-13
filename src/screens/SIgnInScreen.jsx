import { useNavigation } from '@react-navigation/native';
import { Button, Text, View } from 'react-native';

const SignInScreen = () => {
  const navigation = useNavigation();
  const handleHome = () => {
    navigation.replace('MainTabs');
  };
  return (
    <View>
      <Button title="home" onPress={handleHome} />
    </View>
  );
};

export default SignInScreen;
