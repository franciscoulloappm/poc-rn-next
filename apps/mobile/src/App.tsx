import React, { Suspense } from 'react';
import { SafeAreaView, View, Text, ActivityIndicator } from 'react-native';

const RemoteCalculator = React.lazy(() => import('pointsCalculator/Calculator'));

function LoadingState() {
  return (
    <View className="flex-1 justify-center items-center">
      <ActivityIndicator size="large" color="#2563eb" />
      <Text className="mt-4 text-gray-600">Loading calculator...</Text>
      <Text className="mt-2 text-xs text-gray-500">Module Federation</Text>
    </View>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <View className="flex-1 justify-center items-center p-6">
      <View className="bg-red-50 p-6 rounded-lg border border-red-200 max-w-md">
        <Text className="text-red-600 font-semibold text-lg mb-2">
          Failed to Load Remote Component
        </Text>
        <Text className="text-red-500 text-sm mb-4">{message}</Text>
        <Text className="text-gray-600 text-xs">
          Make sure the React SPA is running on localhost:3000
        </Text>
      </View>
    </View>
  );
}

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: string }
> {
  state = { hasError: false, error: '' };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message };
  }

  render() {
    if (this.state.hasError) {
      return <ErrorState message={this.state.error} />;
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <View className="bg-blue-600 p-4">
        <Text className="text-white text-lg font-bold text-center">
          Points Calculator
        </Text>
        <Text className="text-blue-100 text-xs text-center mt-1">
          Loaded via Module Federation
        </Text>
      </View>

      <View className="flex-1 p-4">
        <ErrorBoundary>
          <Suspense fallback={<LoadingState />}>
            <RemoteCalculator />
          </Suspense>
        </ErrorBoundary>
      </View>
    </SafeAreaView>
  );
}