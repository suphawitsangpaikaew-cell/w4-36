import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, SafeAreaView } from "react-native"
import { useState, useEffect } from "react"
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function Home() {
    const [value, setValue] = useState("")
    const [animalName, setAnimalName] = useState<string | null>(null)

    useEffect(() => {
        loadAnimal()
    }, [])

    async function saveAnimal() {
        if (!value.trim()) return; // ป้องกันการบันทึกค่าว่าง
        try {
            await AsyncStorage.setItem("animal", value)
            setAnimalName(value)
            setValue("") // ล้างช่องกรอกหลังจากบันทึก
        } catch (e) {
            console.error("Failed to save", e)
        }
    }

    async function loadAnimal() {
        try {
            const a = await AsyncStorage.getItem("animal")
            setAnimalName(a) // ถ้าไม่มีจะเป็น null
        } catch (e) {
            console.error("Failed to load", e)
        }
    }

    // --- ส่วนที่ขาดไปคือตรงนี้ครับ (Return UI) ---
    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.content}
            >
                <View style={styles.card}>
                    <Text style={styles.header}>ระบบบันทึกชื่อสัตว์ 🐾</Text>

                    {/* ส่วนแสดงผลข้อมูล */}
                    <View style={styles.displayArea}>
                        <Text style={styles.label}>ชื่อปัจจุบัน:</Text>
                        <Text style={styles.resultText}>
                            {animalName ? animalName : "ยังไม่มีข้อมูล"}
                        </Text>
                    </View>

                    {/* ส่วนกรอกข้อมูล */}
                    <Text style={styles.label}>ป้อนชื่อใหม่:</Text>
                    <TextInput
                        style={styles.input}
                        value={value}
                        onChangeText={setValue}
                        placeholder="เช่น แมว, สุนัข..."
                    />

                    <TouchableOpacity style={styles.button} onPress={saveAnimal}>
                        <Text style={styles.buttonText}>บันทึกข้อมูล</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F7FA",
    },
    content: {
        flex: 1,
        justifyContent: "center",
        padding: 20,
    },
    card: {
        backgroundColor: "white",
        padding: 25,
        borderRadius: 15,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
    },
    header: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
        color: "#333",
    },
    displayArea: {
        backgroundColor: "#E3F2FD",
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
        alignItems: "center",
    },
    label: {
        fontSize: 14,
        color: "#666",
        marginBottom: 5,
    },
    resultText: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#1565C0",
    },
    input: {
        borderWidth: 1,
        borderColor: "#DDD",
        borderRadius: 10,
        padding: 15,
        fontSize: 16,
        backgroundColor: "#FAFAFA",
        marginBottom: 15,
    },
    button: {
        backgroundColor: "#4CAF50",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
    },
    buttonText: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold",
    }
})