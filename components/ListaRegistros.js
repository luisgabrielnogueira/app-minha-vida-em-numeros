import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Button } from 'react-native';

export default function ListaRegistros({ registros, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <Text style={styles.subtitulo}>Registros Salvos (Read, Update, Delete)</Text>
      {registros.length > 0 ? [...registros].reverse().map(reg => (
        <View key={reg.id} style={styles.itemHistorico}>
          <Text style={styles.itemTexto}>
            {reg.tarefas}- Tarefas: {reg.tarefas}h,{reg.distracoes} - Distrações: {reg.distracoes}h,{reg.checagem} - Checagem: {reg.checagem}h
          </Text>
          <View style={styles.botoesAcao}>
            {/* Botão de edição */}
            <Button title="Editar" onPress={() => onEdit(reg)} />

            {/* Botão de delete */}
            <TouchableOpacity style={styles.botaoDelete} onPress={() => onDelete(reg.id)}>
              <Text style={styles.botaoTextoAcao}>X</Text>
            </TouchableOpacity>
          </View>
        </View>
      )) : (
        <Text style={styles.itemTexto}>Nenhum registro encontrado.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', borderRadius: 8, padding: 15, marginHorizontal: 15, marginBottom: 20, elevation: 3 },
  subtitulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, color: '#34495e' },
  itemHistorico: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderColor: '#eee' },
  itemTexto: { fontSize: 16, color: '#333' },
  botoesAcao: { flexDirection: 'row', alignItems: 'center' },
  botaoDelete: { backgroundColor: '#e74c3c', borderRadius: 15, width: 30, height: 30, justifyContent: 'center', alignItems: 'center', marginLeft: 10 },
  botaoTextoAcao: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});
