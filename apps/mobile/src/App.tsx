import React, { Suspense } from 'react';
import { SafeAreaView, View, Text, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';

const RemoteCalculator = React.lazy(() => import('pointsCalculator/Calculator'));

function LoadingState() {
  return (
    <View style={styles.centered}>
      <ActivityIndicator size="large" color="#2563eb" />
      <Text style={styles.loadingText}>Loading calculator...</Text>
      <Text style={styles.loadingSubtext}>Module Federation</Text>
    </View>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <View style={styles.centered}>
      <View style={styles.errorBox}>
        <Text style={styles.errorTitle}>Failed to Load Remote Component</Text>
        <Text style={styles.errorMessage}>{message}</Text>
        <Text style={styles.errorHint}>Make sure the React SPA is running on localhost:3000</Text>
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
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Points Calculator</Text>
        <Text style={styles.headerSubtitle}>Loaded via Module Federation</Text>
      </View>
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <ErrorBoundary>
          <Suspense fallback={<LoadingState />}>
            <RemoteCalculator />
          </Suspense>
        </ErrorBoundary>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  header: { backgroundColor: '#2563eb', paddingHorizontal: 16, paddingVertical: 16 },
  headerTitle: { color: '#ffffff', fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
  headerSubtitle: { color: '#bfdbfe', fontSize: 12, textAlign: 'center', marginTop: 4 },
  content: { flex: 1 },
  contentContainer: { padding: 16 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  loadingText: { marginTop: 16, color: '#4b5563' },
  loadingSubtext: { marginTop: 8, fontSize: 12, color: '#9ca3af' },
  errorBox: { backgroundColor: '#fef2f2', padding: 24, borderRadius: 8, borderWidth: 1, borderColor: '#fecaca' },
  errorTitle: { color: '#dc2626', fontWeight: '600', fontSize: 16, marginBottom: 8 },
  errorMessage: { color: '#ef4444', fontSize: 14, marginBottom: 12 },
  errorHint: { color: '#6b7280', fontSize: 12 },
});