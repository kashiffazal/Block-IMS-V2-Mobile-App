import { WebView } from 'react-native-webview';

import React from 'react';

export default function App() {
    return <WebView source={{ uri: 'https://blockims.horizonstradingcorporation.com/' }} style={{ marginTop: 20 }} />;
}