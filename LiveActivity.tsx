import { createLiveActivity } from 'expo-widgets';
import { Text } from '@expo/ui/swift-ui';

function MyActivity() {
  'widget';
  return { banner: <Text>Hello</Text> };
}

// Module scope: the usual pattern for a Live Activity factory.
export default createLiveActivity('MyActivity', MyActivity);
