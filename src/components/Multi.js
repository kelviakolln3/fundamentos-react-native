import React from 'react'
import { Text } from 'react-native'
import Estilo from './estilo'

//Funcao anonima
export default function () {
    return <Text style={Estilo.txtG}>Comp #Oficial</Text>
}

export function Comp1() {
    return <Text style={Estilo.txtG}>Comp #01</Text>
}

export function Comp2() {
    return <Text style={Estilo.txtG}>Comp #02</Text>
}
//A exportacao tambem pode ser feita assim:
/* export {Comp1, Comp2} */
//Se a exportacao for default, nao precisa de chaves na hora de importar. Se for nomeada, precisa de chaves, e o nome faz diferenca