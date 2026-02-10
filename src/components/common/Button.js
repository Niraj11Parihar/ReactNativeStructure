import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { SW, SH, SF } from '../../utils/Dimensions';

const Button = ({ title, onPress, style, textStyle }) => {
    return (
        <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
            <Text style={[styles.text, textStyle]}>{title}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        backgroundColor: '#007AFF',
        paddingVertical: SH(12),
        paddingHorizontal: SW(20),
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: '#FFFFFF',
        fontSize: SF(16),
        fontWeight: '600',
    },
});

export default Button;
