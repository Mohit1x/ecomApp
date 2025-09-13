import { Image, StyleSheet, Text, View } from 'react-native';

const Header = () => {
  return (
    <View style={styles.main}>
      <View style={styles.left}>
        <Image style={styles.image} source={'../assets/header/brand-name'} />
      </View>
      <View style={styles.right}>
        <Text>Header Right</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    width: '100%',
    height: 56,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#D1D1D1',
    paddingHorizontal: 10,
  },
  image: {
    height: 20,
    width: 20,
  },
  left: {
    // You can add styles for left side here if needed
  },
  right: {
    // You can add styles for right side here if needed
  },
});

export default Header;
