import React, { useState, forwardRef, useImperativeHandle, useRef } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TextInputProps,
  ViewStyle,
  TextStyle,
  Pressable,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export interface CustomTextInputProps extends Omit<TextInputProps, 'style'> {
  // Formik integration
  error?: string;
  touched?: boolean;
  
  // Labels and hints
  label?: string;
  hint?: string;
  
  // Password handling
  secureTextEntry?: boolean;
  
  // Icons
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
  
  // Styling
  containerStyle?: ViewStyle;
  inputContainerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  labelStyle?: TextStyle;
  errorStyle?: TextStyle;
  hintStyle?: TextStyle;
  
  // Size variants
  size?: 'small' | 'medium' | 'large';
  
  // Variants
  variant?: 'outlined' | 'filled' | 'underlined';
  
  // States
  disabled?: boolean;
  required?: boolean;
  
  // Character count
  showCharacterCount?: boolean;
  
  // Focus handling
  onFocusChange?: (isFocused: boolean) => void;

  // Color customization
  textColor?: string;
  borderColor?: string;
  focusedBorderColor?: string;
  errorColor?: string;
  errorBorderColor?: string;
  placeholderColor?: string;
}

export interface CustomTextInputRef {
  focus: () => void;
  blur: () => void;
  clear: () => void;
  isFocused: () => boolean;
}

const CustomTextInput = forwardRef<CustomTextInputRef, CustomTextInputProps>(
  (props, ref) => {
    const {
      // Formik
      error,
      touched,
      
      // Labels
      label,
      hint,
      
      // Password
      secureTextEntry = false,
      
      // Icons
      leftIcon,
      rightIcon,
      onRightIconPress,
      
      // Styles
      containerStyle,
      inputContainerStyle,
      inputStyle,
      labelStyle,
      errorStyle,
      hintStyle,
      
      // Variants
      size = 'medium',
      variant = 'outlined',
      
      // States
      disabled = false,
      required = false,
      
      // Character count
      showCharacterCount = false,
      maxLength,
      
      // Value
      value,
      
      // Focus
      onFocusChange,
      onFocus,
      onBlur,
      
      // Color customization
      textColor,
      borderColor,
      focusedBorderColor,
      errorColor,
      errorBorderColor,
      placeholderColor,
      
      ...textInputProps
    } = props;

    const [isFocused, setIsFocused] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const inputRef = useRef<TextInput>(null);
    const focusAnim = useRef(new Animated.Value(0)).current;

    // Expose methods via ref
    useImperativeHandle(ref, () => ({
      focus: () => inputRef.current?.focus(),
      blur: () => inputRef.current?.blur(),
      clear: () => inputRef.current?.clear(),
      isFocused: () => isFocused,
    }));

    const hasError = touched && error;
    const showError = Boolean(hasError);

    const handleFocus = (e: any) => {
      setIsFocused(true);
      Animated.timing(focusAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }).start();
      onFocusChange?.(true);
      onFocus?.(e);
    };

    const handleBlur = (e: any) => {
      setIsFocused(false);
      Animated.timing(focusAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
      onFocusChange?.(false);
      onBlur?.(e);
    };

    const togglePasswordVisibility = () => {
      setIsPasswordVisible(!isPasswordVisible);
    };

    // Size configurations
    const sizeConfig = {
      small: { height: 40, fontSize: 14, iconSize: 18, padding: 8 },
      medium: { height: 48, fontSize: 16, iconSize: 20, padding: 12 },
      large: { height: 56, fontSize: 18, iconSize: 24, padding: 16 },
    };

    const currentSize = sizeConfig[size];

    // Border color animation
    const animatedBorderColor = focusAnim.interpolate({
      inputRange: [0, 1],
      outputRange: showError ? [errorBorderColor || '#EF4444', errorBorderColor || '#EF4444'] : [borderColor || '#D1D5DB', focusedBorderColor || '#3B82F6'],
    });

    // Get input container styles based on variant
    const getInputContainerStyles = (): ViewStyle => {
      const baseStyle: ViewStyle = {
        flexDirection: 'row',
        alignItems: 'center',
        minHeight: currentSize.height,
        paddingHorizontal: currentSize.padding,
      };

      switch (variant) {
        case 'outlined':
          return {
            ...baseStyle,
            borderWidth: 2,
            borderRadius: 8,
            backgroundColor: disabled ? '#F9FAFB' : '#FFFFFF',
          };
        case 'filled':
          return {
            ...baseStyle,
            borderBottomWidth: 2,
            borderRadius: 8,
            backgroundColor: disabled ? '#F3F4F6' : '#F9FAFB',
          };
        case 'underlined':
          return {
            ...baseStyle,
            borderBottomWidth: 2,
            backgroundColor: 'transparent',
            paddingHorizontal: 0,
          };
        default:
          return baseStyle;
      }
    };

    const characterCount = value?.toString().length || 0;

    return (
      <View style={[styles.container, containerStyle]}>
        {/* Label */}
        {label && (
          <View style={styles.labelContainer}>
            <Text
              style={[
                styles.label,
                { fontSize: currentSize.fontSize - 2 },
                isFocused && styles.labelFocused,
                showError && styles.labelError,
                labelStyle,
              ]}
            >
              {label}
              {required && <Text style={styles.required}> *</Text>}
            </Text>
          </View>
        )}

        {/* Input Container */}
        <Animated.View
          style={[
            getInputContainerStyles(),
            { borderColor: animatedBorderColor },
            showError && styles.inputContainerError,
            disabled && styles.inputContainerDisabled,
            inputContainerStyle,
          ]}
        >
          {/* Left Icon */}
          {leftIcon && (
            <Ionicons
              name={leftIcon}
              size={currentSize.iconSize}
              color={showError ? '#EF4444' : isFocused ? '#3B82F6' : '#9CA3AF'}
              style={styles.leftIcon}
            />
          )}

          {/* Text Input */}
          <TextInput
            ref={inputRef}
            style={[
              styles.input,
              {
                fontSize: currentSize.fontSize,
                paddingVertical: currentSize.padding / 2,
                color: textColor || '#1F2937',
              },
              disabled && styles.inputDisabled,
              inputStyle,
            ]}
            placeholderTextColor={placeholderColor || "#9CA3AF"}
            editable={!disabled}
            secureTextEntry={secureTextEntry && !isPasswordVisible}
            value={value}
            maxLength={maxLength}
            onFocus={handleFocus}
            onBlur={handleBlur}
            {...textInputProps}
          />

          {/* Right Icon or Password Toggle */}
          {secureTextEntry ? (
            <Pressable
              onPress={togglePasswordVisibility}
              style={styles.iconButton}
              hitSlop={8}
            >
              <Ionicons
                name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
                size={currentSize.iconSize}
                color={isFocused ? '#3B82F6' : '#9CA3AF'}
              />
            </Pressable>
          ) : rightIcon ? (
            <Pressable
              onPress={onRightIconPress}
              style={styles.iconButton}
              hitSlop={8}
              disabled={!onRightIconPress}
            >
              <Ionicons
                name={rightIcon}
                size={currentSize.iconSize}
                color={isFocused ? '#3B82F6' : '#9CA3AF'}
              />
            </Pressable>
          ) : null}
        </Animated.View>

        {/* Footer: Error, Hint, or Character Count */}
        <View style={styles.footer}>
          <View style={styles.footerLeft}>
            {/* Error Message */}
            {showError ? (
              <View style={styles.errorContainer}>
                <Ionicons name="alert-circle" size={14} color="#EF4444" />
                <Text style={[styles.errorText, errorStyle]}>{error}</Text>
              </View>
            ) : hint ? (
              <Text style={[styles.hintText, hintStyle]}>{hint}</Text>
            ) : null}
          </View>

          {/* Character Count */}
          {showCharacterCount && maxLength && (
            <Text
              style={[
                styles.characterCount,
                characterCount > maxLength && styles.characterCountError,
              ]}
            >
              {characterCount}/{maxLength}
            </Text>
          )}
        </View>
      </View>
    );
  }
);

CustomTextInput.displayName = 'CustomTextInput';

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  labelContainer: {
    marginBottom: 6,
  },
  label: {
    fontWeight: '600',
    color: '#374151',
  },
  labelFocused: {
    color: '#3B82F6',
  },
  labelError: {
    color: '#EF4444',
  },
  required: {
    color: '#EF4444',
  },
  inputContainerError: {
    borderColor: '#EF4444',
  },
  inputContainerDisabled: {
    opacity: 0.6,
  },
  leftIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    color: '#1F2937',
    fontWeight: '400',
  },
  inputDisabled: {
    color: '#9CA3AF',
  },
  iconButton: {
    padding: 4,
    marginLeft: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
    minHeight: 20,
  },
  footerLeft: {
    flex: 1,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  errorText: {
    fontSize: 12,
    color: '#EF4444',
    fontWeight: '500',
  },
  hintText: {
    fontSize: 12,
    color: '#6B7280',
  },
  characterCount: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 8,
  },
  characterCountError: {
    color: '#EF4444',
  },
});

export default CustomTextInput;