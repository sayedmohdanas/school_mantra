import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    Image,
} from 'react-native';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from '../common/metriecs';

const LoginInputField = ({
    label,
    value,
    onChangeText,
    placeholder,
    secureTextEntry = false,
    keyboardType = 'default',
    isPassword = false,
    maxLength = 100,
    leftIcon = null, // AppImages removed
    containerStyle = {},
}) => {
    const [hidePassword, setHidePassword] = useState(secureTextEntry);

    return (
        <View style={[styles.inputContainer, containerStyle]}>
            {/* <Text style={styles.label}>{label}</Text> */}
            <View style={styles.inputWrapper}>
                {/* Left Icon */}
                {leftIcon && (
                    <Image source={leftIcon} style={styles.leftIcon} />
                )}
                {/* Text Input */}
                <TextInput
                    style={styles.textInput}
                    placeholder={placeholder}
                    placeholderTextColor="#999"
                    value={value}
                    maxLength={maxLength}
                    onChangeText={onChangeText}
                    secureTextEntry={hidePassword}
                    keyboardType={keyboardType}
                />
                {/* Right Eye Icon for Password */}
                {isPassword && (
                    <TouchableOpacity onPress={() => setHidePassword(!hidePassword)}>
                        <Image
                            source={hidePassword ? require('../../assets/pass_hide.png') : require('../../assets/pass_show.png')} // Replace with your own eye icons if needed
                            style={styles.eyeIcon}
                        />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    inputContainer: {
        width: '95%',
        alignSelf: 'center',
        marginTop: responsiveHeight(30),
    },
    label: {
        fontSize: responsiveFontSize(14),
        fontWeight: '500',
        color: '#333',
        marginBottom: responsiveHeight(10),
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 0.8,
        borderColor: '#999',
        borderRadius: responsiveHeight(8),
        paddingHorizontal:responsiveWidth(10),
        backgroundColor: '#fff',
    },
    leftIcon: {
        width: responsiveWidth(20),
        height: responsiveWidth(20),
        marginRight: responsiveWidth(8),
        resizeMode: 'contain',
    },
    textInput: {
        flex: 1,
        height: 45,
        fontSize: 14,
        paddingLeft: 10,
        color: '#000',
        borderLeftWidth: 0.2,
        borderLeftColor: 'grey',
    },
    eyeIcon: {
        width: responsiveWidth(20),
        height: responsiveWidth(20),
        marginLeft:responsiveWidth(8),
        resizeMode: 'contain',
    },
});

export default LoginInputField;
