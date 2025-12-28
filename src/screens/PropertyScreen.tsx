import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { MOCK_PROPERTIES } from '../data/mockProperties';
import PropertyCard from '../components/PropertyCard';
import { COLORS, SPACING } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

const PropertyScreen: React.FC = () => {
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.title}>Properties</Text>
                </View>
                <FlatList
                    data={MOCK_PROPERTIES}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => <PropertyCard property={item} />}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    container: {
        flex: 1,
    },
    header: {
        padding: SPACING.md,
        backgroundColor: COLORS.background,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    listContent: {
        paddingBottom: SPACING.xl,
    },
});

export default PropertyScreen;
