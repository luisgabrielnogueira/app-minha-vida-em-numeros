import React, { useState, useEffect } from 'react';
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
  Platform,
  TouchableOpacity,
  Alert,
  Button
} from 'react-native';

import Grafico from './components/Grafico';
import * as Database from './services/Database';
import Formulario from './components/Formulario';
import ListaRegistros from './components/ListaRegistros';
import * as Sharing from 'expo-sharing';

export default function App() {
  const [registros, setRegistros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [ordenacao, setOrdenacao] = useState('recentes'); // valor inicial
  const [registroEmEdicao, setRegistroEmEdicao] = useState(null);

  // Função para iniciar a edição
  const handleIniciarEdicao = (registro) => {
    setRegistroEmEdicao(registro);
  };

  // Função para cancelar a edição
  const handleCancelarEdicao = () => {
    setRegistroEmEdicao(null);
  };

  // Carregar os dados do banco no início
  useEffect(() => {
    const init = async () => {
      const dados = await Database.carregarDados();
      setRegistros(dados);
      setCarregando(false);
    };
    init();
  }, []);

  // Salvar dados quando houver mudanças
  useEffect(() => {
    if (!carregando) {
      Database.salvarDados(registros);
    }
  }, [registros, carregando]);

  // Função para salvar ou atualizar um registro
  const handleSave = (horasEstudo, horasSono) => {
    // Convertendo as horas de estudo e sono para números
    const Num = parseFloat(horasEstudo) || 0;
    const sonoNum = parseFloat(horasSono) || 0;

    // Verificando se estamos em modo de edição ou criação
    if (registroEmEdicao) {
      // MODO DE ATUALIZAÇÃO
      const registrosAtualizados = registros.map(reg =>
        reg.id === registroEmEdicao.id
          ? { ...reg, estudo: estudoNum, sono: sonoNum } // Mantém o ID e a data, mas atualiza o estudo e sono
          : reg
      );
      setRegistros(registrosAtualizados);
      Alert.alert('Sucesso!', 'Registro atualizado!');
    } else {
      // MODO DE CRIAÇÃO
      const novoRegistro = {
        id: new Date().getTime(), // Gera um ID único
        data: new Date().toLocaleDateString('pt-BR'), // Formata a data
        estudo: estudoNum, // A quantidade de horas de estudo
        sono: sonoNum, // A quantidade de horas de sono
      };
      setRegistros([...registros, novoRegistro]); // Adiciona o novo registro à lista
      Alert.alert('Sucesso!', 'Registro salvo!');
    }

    // Limpa o estado de edição após salvar ou criar
    setRegistroEmEdicao(null);
  };

  // Função para deletar um registro
  const handleDelete = (id) => {
    setRegistros(registros.filter(reg => reg.id !== id));
  };

  // Função para exportar os dados
  const exportarDados = async () => {
    const fileUri = Database.fileUri; // Usando a variável exportada se disponível, senão recriar
    if (Platform.OS === 'web') {
      const jsonString = JSON.stringify(registros, null, 2);
      if (registros.length === 0) { return Alert.alert("Aviso", "Nenhum dado para exportar."); }
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'dados.json'; a.click();
      URL.revokeObjectURL(url);
    } else {
      const fileInfo = await FileSystem.getInfoAsync(fileUri);
      if (!fileInfo.exists) { return Alert.alert("Aviso", "Nenhum dado para exportar."); }
      if (!(await Sharing.isAvailableAsync())) { return Alert.alert("Erro", "Compartilhamento não disponível."); }
      await Sharing.shareAsync(fileUri);
    }
  };

  // Se os dados estão carregando, mostra um indicador
  if (carregando) {
    return <View style={styles.loadingContainer}><ActivityIndicator size="large" color="#3498db" /></View>;
  }

  // Ordenando os registros
  let registrosExibidos = [...registros]; // Sempre trabalhe com uma cópia! 

  if (ordenacao === 'maior_agua') {
    // O método .sort() modifica o array, por isso a cópia é importante. 
    // ⚡️ Substitua 'agua' pelo nome do seu campo. 
    registrosExibidos.sort((a, b) => b.agua - a.agua);
  } else {
    // Ordenação padrão por 'recentes' (ID maior primeiro)
    registrosExibidos.sort((a, b) => b.id - a.id);
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.titulo}>Meu Dia Produtivo</Text>
        <Text style={styles.subtituloApp}>App Componentizado</Text>
        <Grafico registros={registrosExibidos} />

        <Formulario
          onSave={handleSave}
          onCancel={handleCancelarEdicao}
          registroEmEdicao={registroEmEdicao}
        />

        {/* Adicionando a barra de filtros antes da lista */}
        <View style={{ flexDirection: 'row', justifyContent: 'center', marginBottom: 10, gap: 10 }}>
          <Button title="Mais Recentes" onPress={() => setOrdenacao('recentes')} />
          {/* ⚡️ Substitua 'agua' pelo nome de um dos seus campos! */}
          <Button title="Maior Valor (Água)" onPress={() => setOrdenacao('maior_agua')} />
        </View>

        <ListaRegistros
          registros={registrosExibidos}
          onEdit={handleIniciarEdicao}
          onDelete={handleDelete}
        />

        <View style={styles.card}>
          <Text style={styles.subtitulo}>Exportar "Banco de Dados"</Text>
          <TouchableOpacity style={styles.botaoExportar} onPress={exportarDados}>
            <Text style={styles.botaoTexto}>Exportar arquivo dados.json</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: Platform.OS === 'android' ? 25 : 0, backgroundColor: '#e0f7fa' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  titulo: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginVertical: 20, color: '#1e3a5f' },
  subtituloApp: { textAlign: 'center', fontSize: 16, color: '#555', marginTop: -20, marginBottom: 20, fontStyle: 'italic' },
  card: { backgroundColor: 'white', borderRadius: 8, padding: 15, marginHorizontal: 15, marginBottom: 20, elevation: 3 },
  subtitulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, color: '#34495e' },
  botaoExportar: { backgroundColor: '#27ae60', padding: 15, borderRadius: 5, alignItems: 'center', marginTop: 5 },
  botaoTexto: { color: 'white', fontSize: 16, fontWeight: 'bold' },
});
