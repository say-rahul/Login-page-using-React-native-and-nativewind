import "./global.css"
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // You would typically handle authentication logic here,
    // e.g., making an API call to a backend server.
    if (email === 'test@example.com' && password === 'password123') {
      Alert.alert('Success', 'Logged in successfully!');
      // Navigate to the main app screen
    } else {
      Alert.alert('Error', 'Invalid email or password.');
    }
  };

  return (
    // Dismiss the keyboard when the user taps outside of an input
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView className="flex-1 items-center justify-center bg-gray-100 p-6">
        <View className="w-full max-w-sm p-8 bg-white rounded-2xl shadow-xl">
          <Text className="text-4xl font-extrabold text-center text-gray-800 mb-6">
            Sign In 
          </Text>
          <Text className="text-base text-center text-gray-600 mb-8">
            Sign in to your account
          </Text>

          {/* Email Input */}
          <View className="mb-4">
            <Text className="text-sm text-gray-700 mb-1 font-medium">Email Address</Text>
            <TextInput
              className="w-full h-12 px-4 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 focus:border-blue-500"
              placeholder="Enter your email"
              placeholderTextColor="#9ca3af"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {/* Password Input */}
          <View className="mb-6">
            <Text className="text-sm text-gray-700 mb-1 font-medium">Password</Text>
            <TextInput
              className="w-full h-12 px-4 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 focus:border-blue-500"
              placeholder="Enter your password"
              placeholderTextColor="#9ca3af"
              secureTextEntry={true}
              value={password}
              onChangeText={setPassword}
            />
          </View>

          {/* Login Button */}
          <TouchableOpacity
            className="w-full h-12 bg-blue-600 rounded-lg items-center justify-center shadow-md"
            onPress={handleLogin}
          >
            <Text className="text-white text-lg font-semibold">Login</Text>
          </TouchableOpacity>

          {/* Forgot Password and Sign Up Link */}
          <View className="mt-6 flex-row items-center justify-center">
            <Text className="text-gray-600">Don't have an account? </Text>
            <TouchableOpacity onPress={() => Alert.alert('Navigate', 'Go to Sign Up screen')}>
              <Text className="text-blue-600 font-semibold">Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}