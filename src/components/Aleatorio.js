import React from "react"
import { Text } from "react-native"
import Estilo from "./estilo"

//Desafio: Criar um componente que gere um numero aleatorio entre min e max, recebidos via props

export default props => {
    const {min, max} = props
    // Gerando um numero aleatorio entre min e max
    const aleatorio = parseInt(Math.random() * (max - min), 10) + min
    return (
        <Text style={Estilo.txtG}>
            Número aleatório entre {min} e {max}: {aleatorio}
        </Text>
        
    )
}

//Tambem pode ser assim:
/* export default ({min, max}) => {
    // Gerando um numero aleatorio entre min e max
    const aleatorio = parseInt(Math.random() * (max - min), 10) + min
    return (
        <Text style={Estilo.txtG}>
            Número aleatório entre {min} e {max}: {aleatorio}
        </Text>
        
    )
} */