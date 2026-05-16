import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Dimensions } from "react-native";
import { useRouter, usePathname } from "expo-router";
import { useColors } from "@/hooks/use-colors";
import { IconSymbol } from "@/components/ui/icon-symbol";

const { width } = Dimensions.get("window");
const isDesktop = width > 768;

interface WebLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export function WebLayout({ children, title }: WebLayoutProps) {
  const colors = useColors();
  const router = useRouter();
  const pathname = usePathname();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      flexDirection: isDesktop ? "row" : "column",
    },
    sidebar: {
      width: isDesktop ? 280 : "100%",
      backgroundColor: colors.surface,
      borderRightWidth: isDesktop ? 1 : 0,
      borderBottomWidth: !isDesktop ? 1 : 0,
      borderColor: colors.border,
      paddingVertical: 20,
      paddingHorizontal: 16,
    },
    logo: {
      fontSize: 24,
      fontWeight: "700",
      color: colors.primary,
      marginBottom: 32,
      textAlign: "center",
    },
    navSection: {
      marginBottom: 24,
    },
    navSectionTitle: {
      fontSize: 12,
      fontWeight: "600",
      color: colors.muted,
      textTransform: "uppercase",
      marginBottom: 12,
      paddingHorizontal: 12,
    },
    navItem: {
      paddingVertical: 12,
      paddingHorizontal: 12,
      marginBottom: 8,
      borderRadius: 8,
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    navItemActive: {
      backgroundColor: colors.primary,
    },
    navItemText: {
      fontSize: 14,
      fontWeight: "500",
      color: colors.foreground,
    },
    navItemTextActive: {
      color: colors.background,
      fontWeight: "600",
    },
    mainContent: {
      flex: 1,
      overflow: "scroll",
    },
    header: {
      backgroundColor: colors.surface,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      paddingVertical: 16,
      paddingHorizontal: 24,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    headerTitle: {
      fontSize: 20,
      fontWeight: "600",
      color: colors.foreground,
    },
    content: {
      flex: 1,
      padding: 24,
    },
  });

  const navItems = [
    { label: "Home", icon: "house.fill", path: "/(tabs)" },
    { label: "Scan Room", icon: "paperplane.fill", path: "/(tabs)/scan" },
    { label: "Guidance", icon: "chevron.right", path: "/(tabs)/guide" },
    { label: "Profile", icon: "house.fill", path: "/(tabs)/profile" },
  ];

  const isActive = (path: string) => pathname === path || pathname.startsWith(path);

  if (!isDesktop) {
    // Mobile layout - just render children
    return <View style={styles.mainContent}>{children}</View>;
  }

  return (
    <View style={styles.container}>
      {/* Sidebar Navigation */}
      <View style={styles.sidebar}>
        <Text style={styles.logo}>QiSpace</Text>

        <View style={styles.navSection}>
          <Text style={styles.navSectionTitle}>Navigation</Text>
          {navItems.map((item) => (
            <TouchableOpacity
              key={item.path}
              style={[styles.navItem, isActive(item.path) && styles.navItemActive]}
              onPress={() => router.push(item.path as any)}
            >
              <IconSymbol
                name={item.icon as any}
                size={20}
                color={isActive(item.path) ? colors.background : colors.foreground}
              />
              <Text
                style={[
                  styles.navItemText,
                  isActive(item.path) && styles.navItemTextActive,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.mainContent}>
        {title && (
          <View style={styles.header}>
            <Text style={styles.headerTitle}>{title}</Text>
          </View>
        )}
        <ScrollView style={styles.content} contentContainerStyle={{ flexGrow: 1 }}>
          {children}
        </ScrollView>
      </View>
    </View>
  );
}
