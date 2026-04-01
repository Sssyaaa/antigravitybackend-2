import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

import AuthNavigator from './AuthNavigator';
import TabNavigator from './TabNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {/* Swap 'Auth' for 'Main' once authenticated */}
            <Stack.Screen name="Auth" component={AuthNavigator} />
            <Stack.Screen name="Main" component={TabNavigator} />
        </Stack.Navigator>
    );
}
