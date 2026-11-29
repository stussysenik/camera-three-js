import { useCallback, useEffect, useState } from "react";
import { Linking, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import CameraSurface from "../components/CameraSurface";
import type { Catalog } from "@atelier/contracts";

const API_URL =
  process.env.EXPO_PUBLIC_API_URL ??
  (Platform.OS === "android" ? "http://10.0.2.2:8791" : "http://localhost:8791");

export default function Home() {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setError(null);
    fetch(`${API_URL}/catalog`)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<Catalog>;
      })
      .then((value) => {
        if (active) setCatalog(value);
      })
      .catch((cause: Error) => {
        if (active) setError(cause.message);
      });
    return () => {
      active = false;
    };
  }, [attempt]);

  const openAr = useCallback(() => {
    if (!catalog?.product.usdz) return;
    void Linking.openURL(`${API_URL}/assets/${catalog.product.usdz}`);
  }, [catalog]);

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <View style={styles.head}>
        <Text style={styles.mark}>ATELIER</Text>
        <Text style={styles.note}>OBJECT STUDIES / 01</Text>
      </View>
      <View style={styles.surface}>
        {catalog ? (
          <CameraSurface
            catalog={catalog}
            modelUrl={`${API_URL}/assets/${catalog.product.model}`}
            dom={{ style: styles.webview, scrollEnabled: false }}
          />
        ) : (
          <View style={styles.state}>
            <Text style={styles.note}>{error ? `CATALOG · ${error}` : "CATALOG · LOADING"}</Text>
            {error ? (
              <Pressable style={styles.button} onPress={() => setAttempt((value) => value + 1)}>
                <Text style={styles.buttonLabel}>RETRY</Text>
              </Pressable>
            ) : null}
          </View>
        )}
      </View>
      <View style={styles.foot}>
        <Text style={styles.note}>{catalog?.product.name ?? "RANGEFINDER NO. 01"}</Text>
        {Platform.OS === "ios" && catalog?.product.usdz ? (
          <Pressable style={styles.button} onPress={openAr}>
            <Text style={styles.buttonLabel}>VIEW IN AR</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f5f5f3", paddingTop: 44 },
  head: {
    minHeight: 32,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#dededc",
  },
  mark: { fontSize: 12, fontWeight: "600", letterSpacing: 3, color: "#171719" },
  note: { fontSize: 10, letterSpacing: 1.4, color: "#707075" },
  surface: { flex: 1, minHeight: 0 },
  webview: { width: "100%", height: "100%" },
  state: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  foot: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#dededc",
  },
  button: {
    borderWidth: 1,
    borderColor: "#171719",
    borderRadius: 2,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  buttonLabel: { fontSize: 10, letterSpacing: 1.2, color: "#171719" },
});
