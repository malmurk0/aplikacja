import { useState } from 'react';
import {
    SafeAreaView,
    View,
    Text,
    TextInput,
    Button,
    FlatList,
    StyleSheet,
    KeyboardAvoidingView,
    Platform
} from 'react-native';

export default function App() {
    const [meal, setMeal] = useState('');
    const [calories, setCalories] = useState('');
    const [meals, setMeals] = useState([]);
    const [total, setTotal] = useState(0);

    const addMeal = () => {
        const kcal = parseInt(calories);

        if (!meal || !kcal) return;

        setMeals([...meals, { id: Date.now().toString(), meal, kcal }]);
        setTotal(total + kcal);

        setMeal('');
        setCalories('');
    };

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.container}
            >
                <Text style={styles.title}>Licznik Kalorii</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Nazwa posiłku"
                    value={meal}
                    onChangeText={setMeal}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Kalorie (kcal)"
                    keyboardType="numeric"
                    value={calories}
                    onChangeText={setCalories}
                />

                <Button title="Dodaj posiłek" onPress={addMeal} />

                <FlatList
                    data={meals}
                    keyExtractor={(item) => item.id}
                    style={{ marginTop: 20 }}
                    renderItem={({ item }) => (
                        <View style={styles.item}>
                            <Text style={styles.itemText}>
                                {item.meal} – {item.kcal} kcal
                            </Text>
                        </View>
                    )}
                />

                <Text style={styles.total}>Suma: {total} kcal</Text>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 12,
        borderRadius: 8,
        marginBottom: 10,
    },
    item: {
        padding: 10,
        borderBottomWidth: 1,
        borderColor: '#eee',
    },
    itemText: {
        fontSize: 16,
    },
    total: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 10,
    },
});
