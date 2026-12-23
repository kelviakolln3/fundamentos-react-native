import React, {Fragment} from "react"
import { Text } from "react-native"
import Estilo from "./estilo"

export default props => {
    return (
        //Fragment é um componente que permite agrupar elementos sem adicionar nós extras ao arvore DOM. 
        //Ele é útil quando você deseja retornar múltiplos elementos sem adicionar um elemento pai desnecessário.
        <Fragment>
            <Text style={Estilo.txtG}>{props.principal}</Text>
            <Text>{props.secundario}</Text>
        </Fragment>
    )
} 