import React, { useState } from 'react'
import {Text, Button} from 'react-native'
import Estilo from './estilo'

//Ao adicionar um valor no descructuring, caso o valor não seja passado, ele assume o valor default
export default ({inicial = 0, passo = 1}) => {
    //let numero = props.inicial
    //A função useState retorna um array com 2 posições, a primeira é o valor do estado e 
    //a segunda é uma função que atualiza o valor do estado
    const [numero, setNumero] = useState(inicial)
    const inc = () => setNumero(numero + passo)
    const dec = () => setNumero(numero - passo)

    return (
       <React.Fragment> 
            <Text style={Estilo.txtG}> {numero} </Text>
            <Button title='+' onPress={inc}/>
            <Button title='-' onPress={dec}/>
       </React.Fragment>
    )
}

//const nome = "Ada";
// nome = "Boris"; // TypeError: Assignment to constant variable

//let contador = 0;
//contador += 1; // ok, let permite reatribuir   