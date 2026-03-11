/**
 * React Native Smartlink - Example App
 *
 * Demonstrates:
 * - createLink: Generate deep link URLs
 * - listenLink: Handle deep links when app is open
 * - getInitialLink: Handle deep link that launched the app
 */

import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Linking,
} from 'react-native';
import {
  configure,
  createLink,
  listenLink,
  getInitialLink,
  ParsedLink,
} from 'react-native-smartlink';

// Configure with your smartlink.config.json (in real app, import the file)
configure({
  domain: 'https://myapp.link',
  scheme: 'myapp',
  universalLinks: true,
});

export default function App() {
  const [initialLink, setInitialLink] = useState<ParsedLink | null>(null);
  const [receivedLinks, setReceivedLinks] = useState<ParsedLink[]>([]);

  useEffect(() => {
    // Handle deep link that launched the app (cold start)
    getInitialLink().then((link) => {
      if (link) {
        setInitialLink(link);
      }
    });
    console.log('Initial link:', initialLink);

    // Listen for deep links when app is already open
    const unsubscribe = listenLink((data) => {
      console.log('Deep link received:', data);
      setReceivedLinks((prev) => [data, ...prev]);
    });

    return unsubscribe;
  }, []);

  const handleCreateLink = (path: string, params?: Record<string, string | number>) => {
    const url = createLink(path, params);
    console.log('Created link:', url);
    Linking.openURL(url).catch(() => {
      // Simulate: in real device, this would open the app
      console.log('Link (copy to test):', url);
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>React Native Smartlink</Text>
      <Text style={styles.subtitle}>Deep Linking Example</Text>

      {/* Initial Link Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Initial Link (Cold Start)</Text>
        {initialLink ? (
          <View style={styles.linkBox}>
            <Text style={styles.linkPath}>Path: {initialLink.path}</Text>
            <Text style={styles.linkParams}>
              Params: {JSON.stringify(initialLink.params)}
            </Text>
          </View>
        ) : (
          <Text style={styles.placeholder}>No initial link</Text>
        )}
      </View>

      {/* Received Links Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Received Links (App Open)</Text>
        {receivedLinks.length > 0 ? (
          receivedLinks.map((link, i) => (
            <View key={i} style={styles.linkBox}>
              <Text style={styles.linkPath}>{link.path}</Text>
              <Text style={styles.linkParams}>
                {JSON.stringify(link.params)}
              </Text>
            </View>
          ))
        ) : (
          <Text style={styles.placeholder}>No links received yet</Text>
        )}
      </View>

      {/* Create Link Examples */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Create Link Examples</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => handleCreateLink('product', { id: 10 })}
        >
          <Text style={styles.buttonText}>product?id=10</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.button}
          onPress={() => handleCreateLink('user/profile', { userId: '123' })}
        >
          <Text style={styles.buttonText}>user/profile?userId=123</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.button}
          onPress={() => handleCreateLink('home')}
        >
          <Text style={styles.buttonText}>home (no params)</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.hint}>
        Test deep links:{'\n'}
        • myapp://product?id=10{'\n'}
        • myapp://user/profile?userId=123
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 32,
  },
  section: {
    marginBottom: 24,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  linkBox: {
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  linkPath: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  linkParams: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  placeholder: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  hint: {
    fontSize: 12,
    color: '#999',
    marginTop: 16,
    fontFamily: 'monospace',
  },
});
