import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { SW, SH, SF } from '../../utils/Dimensions';

const HomeScreen = () => {
    // 1. State/Hooks
    const { data } = useSelector((state) => state.user);

    // 2. useEffects
    useEffect(() => {
        console.log('Home Screen Mounted');
    }, []);

    // 3. Render
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Home Dashboard</Text>
            <Text style={styles.subtitle}>Welcome, {data?.name || 'User'}!</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f8f9fa',
    },
    title: {
        fontSize: SF(22),
        fontWeight: '700',
        color: '#333',
    },
    subtitle: {
        fontSize: SF(16),
        color: '#666',
        marginTop: SH(10),
    },
});

export default HomeScreen;
