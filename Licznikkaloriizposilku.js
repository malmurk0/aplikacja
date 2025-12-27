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
    Platform,
    TouchableOpacity,
} from 'react-native';

// ===== KOMPONENT POJEDYNCZEGO POSIŁKU =====
function MealItem({ item, onRemove }) {
    return (
        <View style={styles.item}>
            <View>
                <Text style={styles.itemText}>{item.meal}</Text>
                <Text style={styles.itemSub}>
                    {item.kcal} kcal | B: {item.protein}g | W: {item.carbs}g | T: {item.fat}g
                </Text>
            </View>
            <TouchableOpacity onPress={() => onRemove(item.id)}>
                <Text style={styles.delete}>Usuń</Text>
            </TouchableOpacity>
        </View>
    );
}

// ===== GŁÓWNA APLIKACJA =====
export default function App() {
    const [meal, setMeal] = useState('');
    const [calories, setCalories] = useState('');
    const [protein, setProtein] = useState('');
    const [carbs, setCarbs] = useState('');
    const [fat, setFat] = useState('');

    const [meals, setMeals] = useState([]);
    const [total, setTotal] = useState({ kcal: 0, protein: 0, carbs: 0, fat: 0 });

    const addMeal = () => {
        const kcal = parseInt(calories);
        const p = parseInt(protein);
        const c = parseInt(carbs);
        const f = parseInt(fat);

        if (!meal || !kcal) return;

        const newMeal = {
            id: Date.now().toString(),
            meal,
            kcal,
            protein: p || 0,
            carbs: c || 0,
            fat: f || 0,
        };

        setMeals([...meals, newMeal]);
        setTotal({
            kcal: total.kcal + kcal,
            protein: total.protein + (p || 0),
            carbs: total.carbs + (c || 0),
            fat: total.fat + (f || 0),
        });

        setMeal('');
        setCalories('');
        setProtein('');
        setCarbs('');
        setFat('');
    };

    const removeMeal = (id) => {
        const mealToRemove = meals.find((m) => m.id === id);
        if (!mealToRemove) return;

        setMeals(meals.filter((m) => m.id !== id));
        setTotal({
            kcal: total.kcal - mealToRemove.kcal,
            protein: total.protein - mealToRemove.protein,
            carbs: total.carbs - mealToRemove.carbs,
            fat: total.fat - mealToRemove.fat,
        });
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
                <TextInput
                    style={styles.input}
                    placeholder="Białko (g)"
                    keyboardType="numeric"
                    value={protein}
                    onChangeText={setProtein}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Węglowodany (g)"
                    keyboardType="numeric"
                    value={carbs}
                    onChangeText={setCarbs}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Tłuszcze (g)"
                    keyboardType="numeric"
                    value={fat}
                    onChangeText={setFat}
                />

                <Button title="Dodaj posiłek" onPress={addMeal} />

                <FlatList
                    data={meals}
                    keyExtractor={(item) => item.id}
                    style={{ marginTop: 20 }}
                    renderItem={({ item }) => (
                        <MealItem item={item} onRemove={removeMeal} />
                    )}
                />

                <View style={styles.summary}>
                    <Text style={styles.total}>Suma: {total.kcal} kcal</Text>
                    <Text>Białko: {total.protein} g</Text>
                    <Text>Węglowodany: {total.carbs} g</Text>
                    <Text>Tłuszcze: {total.fat} g</Text>
                </View>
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
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    itemText: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    itemSub: {
        fontSize: 14,
        color: '#555',
    },
    delete: {
        color: 'red',
        fontWeight: 'bold',
    },
    summary: {
        marginTop: 15,
        alignItems: 'center',
    },
    total: {
        fontSize: 22,
        fontWeight: 'bold',
    },
});
