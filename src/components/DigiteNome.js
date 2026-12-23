import React, {useState} from 'react'
import {View, Text ,TextInput} from 'react-native'

export default props => {
    const [nome, setNome] = useState('Teste')

    return (
        <View>
            <Text>{nome}</Text>
            <TextInput
                placeholder='Digite seu nome'
                value={nome}
                onChangeText={n => setNome(n)}
            />
        </View>
    )
}
//Mudando o estado da aplicação, 
// o componente é re-renderizado, 
// e o valor do input é atualizado. 
// Para isso, precisamos passar uma função para o 
// onChangeText do TextInput, que vai atualizar o estado da 
// aplicação com o valor digitado no input.