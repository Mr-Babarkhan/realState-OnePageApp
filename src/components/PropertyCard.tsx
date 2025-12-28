import React, { useRef } from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity,
    Animated,
    Dimensions,
} from 'react-native';
import { Property } from '../types/property';
import { useFavorites } from '../context/FavoritesContext';
import { COLORS, SPACING } from '../theme';

const { width } = Dimensions.get('window');

interface PropertyCardProps {
    property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
    const { toggleFavorite, isFavorite } = useFavorites();
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
        Animated.spring(scaleAnim, {
            toValue: 0.98,
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            useNativeDriver: true,
        }).start();
    };

    const favorited = isFavorite(property.id);

    return (
        <Animated.View
            style={[
                styles.card,
                {
                    transform: [{ scale: scaleAnim }],
                },
            ]}
        >
            <TouchableOpacity
                activeOpacity={1}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                style={styles.container}
            >
                <Image source={{ uri: property.image }} style={styles.image} />

                <TouchableOpacity
                    style={styles.favoriteButton}
                    onPress={() => toggleFavorite(property.id)}
                >
                    <Text style={[styles.favoriteIcon, favorited && styles.favoritedIcon]}>
                        {favorited ? '❤️' : '🤍'}
                    </Text>
                </TouchableOpacity>

                <View style={styles.content}>
                    <Text style={styles.price}>{property.price}</Text>
                    <Text style={styles.location}>{property.location}</Text>

                    <View style={styles.details}>
                        <View style={styles.detailItem}>
                            <Text style={styles.detailText}>🛏 {property.bedrooms} Beds</Text>
                        </View>
                        <View style={styles.detailItem}>
                            <Text style={styles.detailText}>🚿 {property.bathrooms} Baths</Text>
                        </View>
                        <View style={styles.detailItem}>
                            <Text style={styles.detailText}>📐 {property.size}</Text>
                        </View>
                    </View>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    card: {
        marginHorizontal: SPACING.md,
        marginVertical: SPACING.sm,
        backgroundColor: COLORS.card,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    container: {
        overflow: 'hidden',
        borderRadius: 16,
    },
    image: {
        width: '100%',
        height: 200,
        resizeMode: 'cover',
    },
    favoriteButton: {
        position: 'absolute',
        top: SPACING.sm,
        right: SPACING.sm,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderRadius: 20,
        width: 36,
        height: 36,
        justifyContent: 'center',
        alignItems: 'center',
    },
    favoriteIcon: {
        fontSize: 18,
    },
    favoritedIcon: {
        color: COLORS.favorite,
    },
    content: {
        padding: SPACING.md,
    },
    price: {
        fontSize: 22,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: SPACING.xs,
    },
    location: {
        fontSize: 14,
        color: COLORS.secondaryText,
        marginBottom: SPACING.md,
    },
    details: {
        flexDirection: 'row',
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        paddingTop: SPACING.sm,
        justifyContent: 'space-between',
    },
    detailItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    detailText: {
        fontSize: 12,
        color: COLORS.text,
    },
});

export default PropertyCard;
