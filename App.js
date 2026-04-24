import { useState } from 'react';
import { View, TextInput, TouchableOpacity, FlatList, StyleSheet, Text } from 'react-native';

export default function App() {
    const [novaTarefa, setNovaTarefa] = useState('');
    const [listaTarefas, setListaTarefas] = useState([]);

    const adicionarTarefa = () => {
        if (novaTarefa.trim() === '') return;

        const tarefaObjeto = {
            id: String(Date.now()),
            texto: novaTarefa,
        };

        setListaTarefas([...listaTarefas, tarefaObjeto]);
        setNovaTarefa('');
    };

    const removerTarefa = (idParaRemover) => {
        const listaFiltrada = listaTarefas.filter((item) => item.id !== idParaRemover);

        setListaTarefas(listaFiltrada);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>💖 Minhas Tarefas</Text>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="O que vamos fazer hoje? 💅"
                    placeholderTextColor="#FF69B4"
                    value={novaTarefa}
                    onChangeText={setNovaTarefa}
                />

                <TouchableOpacity style={styles.botaoAdicionar} onPress={adicionarTarefa}>
                    <Text style={styles.textoBotaoAdicionar}>+</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={listaTarefas}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.itemLista}>
                        <Text style={styles.textoItem}>{item.texto}</Text>

                        <TouchableOpacity
                            style={styles.botaoRemover}
                            onPress={() => removerTarefa(item.id)}>
                            <Text style={styles.textoBotaoRemover}>X</Text>
                        </TouchableOpacity>
                    </View>
                )}
                ListEmptyComponent={() => (
                    <Text style={styles.textoVazio}>
                        Nenhuma tarefa por aqui 💖✨ aproveita pra descansar 😌
                    </Text>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF0F8',
        paddingTop: 60,
        paddingHorizontal: 20,
    },

    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FF1493',
        marginBottom: 20,
        textAlign: 'center',
    },

    inputContainer: {
        flexDirection: 'row',
        marginBottom: 20,
    },

    input: {
        flex: 1,
        height: 50,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        paddingHorizontal: 15,
        fontSize: 16,
        borderWidth: 2,
        borderColor: '#FF69B4',
    },

    botaoAdicionar: {
        width: 50,
        height: 50,
        backgroundColor: '#FF1493',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 10,
    },

    textoBotaoAdicionar: {
        color: '#FFF',
        fontSize: 24,
        fontWeight: 'bold',
    },

    itemLista: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        padding: 15,
        borderRadius: 12,
        marginBottom: 10,
        justifyContent: 'space-between',
        alignItems: 'center',
        borderLeftWidth: 6,
        borderLeftColor: '#FF1493',
        elevation: 3,
    },

    textoItem: {
        fontSize: 16,
        color: '#333',
    },

    botaoRemover: {
        backgroundColor: '#FF69B4',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 8,
    },

    textoBotaoRemover: {
        color: '#FFF',
        fontWeight: 'bold',
    },

    textoVazio: {
        textAlign: 'center',
        marginTop: 20,
        color: '#FF69B4',
        fontSize: 16,
    },
});
