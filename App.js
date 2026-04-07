import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";

export default function App() {
  const [valor01, setValor01] = useState(0)
  const [valor02, setValor02] = useState(0)
  const [resultado, setResultado] = useState(0)

  function somar(){
    setResultado(Number(valor01) + Number(valor02))
    console.log(resultado)
  }

  function subtrair(){
    setResultado(Number(valor01) - Number(valor02))
    console.log(resultado)
  }    
  
  function multiplicar(){
    setResultado(Number(valor01) * Number(valor02))
    console.log(resultado)
  }

  function dividir(){
    setResultado(Number(valor01) / Number(valor02))
    console.log(resultado)
  }
  return (
    <View style={styles.fundo}>
      <View style={styles.fundocalculadora}>
        
        <Text style={styles.titulo}>CALCULADORA</Text>

        <TextInput
          onChangeText={setValor01}
          placeholder='Valor 1'
          style={styles.comando}
          placeholderTextColor='gray'
        />

        <TextInput
          onChangeText={setValor02}
          placeholder='Valor 2'
          style={styles.comando}
          placeholderTextColor='gray'
        />

        <View style={styles.botaocontainer}>
          <TouchableOpacity style={[styles.botao, styles.verde]} onPress={somar}>
            <Text style={styles.botaotexto}>SOMAR</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.botao, styles.rosa]} onPress={subtrair}>
            <Text style={styles.botaotexto}>SUBTRAIR</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.botao, styles.vermelho]} onPress={multiplicar}>
            <Text style={styles.botaotexto}>MULTIPLICAR</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.botao, styles.azul]} onPress={dividir}>
            <Text style={styles.botaotexto}>DIVIDIR</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.caixaresultado}>
          <Text style={styles.textoresultado}>{resultado}</Text>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: 'grey',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fundocalculadora: {
    width: '20%',
    backgroundColor: 'white',
    padding: 20,
    elevation: 3,
  },
  titulo: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
    color: 'black',
  },
  comando: {
    borderWidth: 1,
    borderColor: 'black',
    padding: 10,
    marginBottom: 15,
  },
  botaocontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  botao: {
    flex: 1,
    padding: 10,
    marginHorizontal: 3,
    alignItems: 'center',
  },
  verde: {
    backgroundColor: 'green',
  },
  rosa: {
    backgroundColor: 'magenta',
  },
  vermelho: {
    backgroundColor: 'red',
  },
  azul: {
    backgroundColor: 'blue',
  },
  botaotexto: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  caixaresultado: {
    backgroundColor: 'black',
    padding: 15,
    alignItems: 'center',
  },
  textoresultado: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
  },
});