import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { login } from '../../store/slices/userSlice';
import { SW, SH, SF } from '../../utils/Dimensions';

const LoginScreen = () => {
    // 1. State/Hooks
    const [email, setEmail] = useState('');
    const dispatch = useDispatch();

    // 2. Handlers
    const handleLogin = () => {
        dispatch(login({ email, name: 'John Doe' }));
    };

    // 3. Render
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome Back</Text>
            <TextInput
                style={styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
            />
            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>
        </View>
    );
};

// 4. Styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: SW(20),
        backgroundColor: '#fff',
    },
    title: {
        fontSize: SF(24),
        fontWeight: 'bold',
        marginBottom: SH(20),
        textAlign: 'center',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: SW(10),
        borderRadius: 8,
        marginBottom: SH(15),
    },
    button: {
        backgroundColor: '#007AFF',
        padding: SH(15),
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: SF(16),
    },
});

// 5. Export
export default LoginScreen;
