import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SF } from '../../utils/Dimensions';

const NotificationsScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Notifications</Text>
            <Text>No new notifications.</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: SF(22),
        fontWeight: '700',
        marginBottom: 10,
    },
});

export default NotificationsScreen;
