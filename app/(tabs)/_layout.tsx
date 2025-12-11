import React from 'react';
import { Label, NativeTabs, Badge } from 'expo-router/unstable-native-tabs';

export default function TabLayout() {

  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index" role={'history'}>
        <Label>Home</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="explore" role={'search'}>
        <Badge>1</Badge>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
