#!/usr/bin/env node

/**
 * React Native Smartlink CLI - Init Command
 *
 * Configures deep linking for React Native and Expo projects.
 * Run: npx react-native-smartlink init
 */

// Check for init command
const args = process.argv.slice(2);
if (args[0] !== 'init') {
  console.log('Usage: npx react-native-smartlink init');
  console.log('');
  console.log('Configures deep linking for your React Native or Expo app.');
  process.exit(args[0] === '--help' || args[0] === '-h' ? 0 : 1);
}

// Non-interactive mode: npx react-native-smartlink init --domain https://x.com --scheme myapp --universal-links
const nonInteractive = args.includes('--domain') || args.includes('-d');

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const PROJECT_ROOT = process.cwd();

function createReadlineInterface() {
  return readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
}

function question(rl, prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, (answer) => {
      resolve(answer.trim());
    });
  });
}

function detectExpo() {
  const appJsonPath = path.join(PROJECT_ROOT, 'app.json');
  const appConfigPath = path.join(PROJECT_ROOT, 'app.config.js');
  const appConfigTsPath = path.join(PROJECT_ROOT, 'app.config.ts');
  return (
    fs.existsSync(appJsonPath) ||
    fs.existsSync(appConfigPath) ||
    fs.existsSync(appConfigTsPath)
  );
}

function detectReactNative() {
  const androidManifestPath = path.join(
    PROJECT_ROOT,
    'android',
    'app',
    'src',
    'main',
    'AndroidManifest.xml'
  );
  return fs.existsSync(androidManifestPath);
}

function writeSmartlinkConfig(domain, scheme, universalLinks) {
  const config = {
    domain,
    scheme,
    universalLinks,
  };
  const configPath = path.join(PROJECT_ROOT, 'smartlink.config.json');
  fs.writeFileSync(configPath, JSON.stringify(config, null, 2), 'utf8');
  console.log('✓ Created smartlink.config.json');
}

function updateAppJson(scheme) {
  const appJsonPath = path.join(PROJECT_ROOT, 'app.json');
  if (!fs.existsSync(appJsonPath)) {
    console.log('⚠ app.json not found, skipping Expo scheme update');
    return;
  }

  let appJson;
  try {
    appJson = JSON.parse(fs.readFileSync(appJsonPath, 'utf8'));
  } catch (err) {
    console.log('⚠ Could not parse app.json:', err.message);
    return;
  }

  if (!appJson.expo) {
    appJson.expo = {};
  }
  appJson.expo.scheme = scheme;
  fs.writeFileSync(appJsonPath, JSON.stringify(appJson, null, 2), 'utf8');
  console.log('✓ Updated app.json with scheme:', scheme);
}

function updateAndroidManifest(domain, scheme) {
  const manifestPath = path.join(
    PROJECT_ROOT,
    'android',
    'app',
    'src',
    'main',
    'AndroidManifest.xml'
  );

  if (!fs.existsSync(manifestPath)) {
    console.log('⚠ AndroidManifest.xml not found, skipping Android setup');
    return;
  }

  let manifest = fs.readFileSync(manifestPath, 'utf8');

  // Parse domain for intent filter (remove https://)
  const domainHost = domain.replace(/^https?:\/\//, '').replace(/\/$/, '');

  // Check if we already have smartlink intent filters
  if (manifest.includes('react-native-smartlink') || manifest.includes(domainHost)) {
    console.log('✓ AndroidManifest.xml already configured for deep links');
    return;
  }

  // Find the main activity and add intent filters before closing </activity>
  const intentFilterBlock = `
      <!-- React Native Smartlink - Deep linking -->
      <intent-filter>
        <action android:name="android.intent.action.VIEW"/>
        <category android:name="android.intent.category.DEFAULT"/>
        <category android:name="android.intent.category.BROWSABLE"/>
        <data android:scheme="${scheme}" android:host=""/>
        <data android:scheme="https" android:host="${domainHost}" android:pathPrefix="/"/>
      </intent-filter>`;

  // Insert before the closing </activity> of the main activity
  const activityRegex = /(<activity[^>]*android:name="\.MainActivity"[^>]*>)([\s\S]*?)(<\/activity>)/;
  const match = manifest.match(activityRegex);

  if (match) {
    const [, openTag, content, closeTag] = match;
    const newActivity = openTag + content + intentFilterBlock + '\n    ' + closeTag;
    manifest = manifest.replace(activityRegex, newActivity);
    fs.writeFileSync(manifestPath, manifest, 'utf8');
    console.log('✓ Updated AndroidManifest.xml with deep link intent filters');
  } else {
    console.log('⚠ Could not find MainActivity in AndroidManifest.xml');
    console.log('  Add the following intent filter manually to your main activity:');
    console.log(intentFilterBlock);
  }
}

function parseArgs() {
  const getArg = (name, short) => {
    const i = args.indexOf(name) >= 0 ? args.indexOf(name) : args.indexOf(short);
    return i >= 0 && args[i + 1] ? args[i + 1] : null;
  };
  return {
    domain: getArg('--domain', '-d') || 'https://myapp.link',
    scheme: getArg('--scheme', '-s') || 'myapp',
    universalLinks: args.includes('--universal-links') || args.includes('-u'),
  };
}

async function run() {
  console.log('\n🔗 React Native Smartlink - Deep Link Setup\n');

  let domain, scheme, universalLinks;

  if (nonInteractive) {
    const parsed = parseArgs();
    domain = parsed.domain;
    scheme = parsed.scheme;
    universalLinks = parsed.universalLinks;
    console.log(`Domain: ${domain}, Scheme: ${scheme}, Universal Links: ${universalLinks}\n`);
  } else {
    const rl = createReadlineInterface();

    try {
      const domainAnswer = await question(
        rl,
        '1️⃣  Enter your app domain (e.g., https://myapp.link): '
      );
      domain = domainAnswer || 'https://myapp.link';

      const schemeAnswer = await question(
        rl,
        '2️⃣  Enter your app scheme (e.g., myapp): '
      );
      scheme = schemeAnswer || 'myapp';

      const universalAnswer = await question(
        rl,
        '3️⃣  Enable universal links? (yes/no): '
      );
      universalLinks = /^(y|yes|true|1)$/i.test(universalAnswer || 'no');

      rl.close();
    } catch (err) {
      rl.close();
      throw err;
    }
  }

  try {
    console.log('\nConfiguring...\n');

    writeSmartlinkConfig(domain, scheme, universalLinks);

    if (detectExpo()) {
      updateAppJson(scheme);
    }

    if (detectReactNative()) {
      updateAndroidManifest(domain, scheme);
    }

    console.log('\n✅ Setup complete!\n');
    console.log('Next steps:');
    console.log('1. Add to your App.tsx (or entry point):');
    console.log('   import { configure, listenLink } from "react-native-smartlink";');
    console.log('   import config from "./smartlink.config.json";');
    console.log('   configure(config);');
    console.log('   listenLink((data) => console.log("Deep link:", data));');
    console.log('');
    console.log('2. For Expo: run "npx expo prebuild" to regenerate native projects');
    console.log('3. For iOS: Add associated domains in Xcode (see README)');
    console.log('');
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}

run();
