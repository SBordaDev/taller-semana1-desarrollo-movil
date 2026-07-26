import { useCallback, useEffect, useRef, useState } from 'react';
import { Animated } from 'react-native';
import { Accelerometer } from 'expo-sensors';

const MAX_ROTATION = 45;
const SENSOR_MULTIPLIER = 2.8;
const UPDATED_INTERVAL= 32;

export function useCardTilt() {
    const rotateX = useRef(new Animated.Value(0)).current;
    const rotateY = useRef(new Animated.Value(0)).current;

    const [isInteractive, setIsInteractive] = useState(true);

    useEffect(() => {
        Accelerometer.setUpdateInterval(UPDATED_INTERVAL);

        const subscription = Accelerometer.addListener(({ x, y }) => {
            if (!isInteractive) return;

            rotateX.stopAnimation();
            rotateY.stopAnimation();

            Animated.timing(rotateX, {
                toValue: y * SENSOR_MULTIPLIER,
                duration: 35,
                useNativeDriver: true,
            }).start();

            Animated.timing(rotateY, {
                toValue: x * SENSOR_MULTIPLIER,
                duration: 35,
                useNativeDriver: true,
            }).start();
        });

        return () => {
        subscription.remove();
        };
    }, [isInteractive, rotateX, rotateY]);

    const toggleInteraction = useCallback(() => {
        setIsInteractive((previous) => {
        const next = !previous;

        if (!next) {
            Animated.parallel([
            Animated.timing(rotateX, {
                toValue: 0,
                duration: 220,
                useNativeDriver: true,
            }),
            Animated.timing(rotateY, {
                toValue: 0,
                duration: 220,
                useNativeDriver: true,
            }),
            ]).start();
        }

        return next;
        });
    }, [rotateX, rotateY]);

    const tiltStyle = {
        transform: [
        { perspective: 1000 },

        {
            rotateX: rotateX.interpolate({
            inputRange: [-SENSOR_MULTIPLIER, SENSOR_MULTIPLIER],
            outputRange: [`${MAX_ROTATION}deg`, `-${MAX_ROTATION}deg`],
            extrapolate: 'clamp',
            }),
        },

        {
            rotateY: rotateY.interpolate({
            inputRange: [-SENSOR_MULTIPLIER, SENSOR_MULTIPLIER],
            outputRange: [`${MAX_ROTATION}deg`, `${-MAX_ROTATION}deg`],
            extrapolate: 'clamp',
            }),
        },
        ],
    };

    return {
        tiltStyle,
        toggleInteraction,
        isInteractive,
    };
}