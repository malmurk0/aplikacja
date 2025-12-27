import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function App() {
    const [waga, setWaga] = useState('');
    const [wzrost, setWzrost] = useState('');
    const [bmi, setBmi] = useState(null);
    const [opis, setOpis] = useState('');

    const obliczBMI = () => {
        const w = parseFloat(waga);
        const h = parseFloat(wzrost) / 100; // cm -> m

        if (!w || !h) {
            setOpis('Podaj poprawne dane');
            setBmi(null);
            return;
        }

        const wynik = (w / (h * h)).toFixed(2);
        setBmi(wynik);

        if (wynik < 18.5) setOpis('Niedowaga');
        else if (wynik < 25) setOpis('Waga prawidłowa');
        else if (wynik < 30) setOpis('Nadwaga');
        else setOpis('Otyłość');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Kalkulator BMI</Text>

            <TextInput
                style={styles.input}
                placeholder="Waga (kg)"
                keyboardType="numeric"
                value={waga}
                onChangeText={setWaga}
            />

            <TextInput
                style={styles.input}
                placeholder="Wzrost (cm)"
                keyboardType="numeric"
                value={wzrost}
                onChangeText={setWzrost}
            />

            <TouchableOpacity style={styles.button} onPress={obliczBMI}>
                <Text style={styles.buttonText}>Oblicz BMI</Text>
            </TouchableOpacity>

            {bmi && (
                <View style={styles.result}>
                    <Text style={styles.bmi}>BMI: {bmi}</Text>
                    <Text style={styles.desc}>{opis}</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: 'white',

    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 30,
    },
    input: {
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 8,
        marginBottom: 15,
        fontSize: 16,
    },
    button: {
        backgroundColor: '#4CAF50',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    result: {
        marginTop: 30,
        alignItems: 'center',
    },
    bmi: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    desc: {
        fontSize: 18,
        marginTop: 10,
    },
});
