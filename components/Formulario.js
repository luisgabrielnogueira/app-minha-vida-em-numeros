import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function Formulario({ onSave, onCancel, registroEmEdicao }) {
  const [tarefasConcluidas, setTarefasConcluidas] = useState('');
  const [minutosDistraidos, setMinutosDistraidos] = useState('');
  const [checagemRedesociais, setChecagemRedesSociais] = useState('');

  useEffect(() => {
    if (registroEmEdicao) {
      setHorasEstudo(String(registroEmEdicao.estudo));
      setHorasSono(String(registroEmEdicao.sono));
    } else {
      setHorasEstudo('');
      setHorasSono('');
    }
  }, [registroEmEdicao]);

  const handleSaveClick = () => {
    onSave(tarefasConcluidas, minutosDistraidos, checagemRedesociais);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.subtitulo}>
        {registroEmEdicao ? 'Editando Registro (Update)' : 'Novo Registro (Create)'}
      </Text>
      <TextInput style={styles.input} placeholder="Tarefas Concluídas" keyboardType="numeric" value={horasEstudo} onChangeText={setHorasEstudo} />
      <TextInput style={styles.input} placeholder="Minutos Distraidos " keyboardType="numeric" value={horasSono} onChangeText={setHorasSono} />
      <TextInput style={styles.input} placeholder="Checagem Redes Sociais " keyboardType="numeric" value={horasSono} onChangeText={setHorasSono} />

      <TouchableOpacity style={styles.botao} onPress={handleSaveClick}>
        <Text style={styles.botaoTexto}>
          {registroEmEdicao ? 'Atualizar Registro' : 'Gravar no Arquivo'}
        </Text>
      </TouchableOpacity>

      {registroEmEdicao && (
        <TouchableOpacity style={styles.botaoCancelar} onPress={onCancel}>
          <Text style={styles.botaoTexto}>Cancelar Edição</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
    card: { backgroundColor: '#e0f7fa', borderRadius: 8, padding: 15, marginHorizontal: 15, marginBottom: 20, elevation: 3 },
    subtitulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, color: '#34495e' },
    input: { borderWidth: 1, borderColor: '#cccccc', borderRadius: 5, padding: 12, fontSize: 16, marginBottom: 10 },
    botao: { backgroundColor: '#3498db', padding: 15, borderRadius: 5, alignItems: 'center', marginTop: 5 },
    botaoTexto: { color: 'white', fontSize: 16, fontWeight: 'bold' },
    botaoCancelar: { backgroundColor: '#7f8c8d', padding: 10, borderRadius: 5, alignItems: 'center', marginTop: 10 },
});