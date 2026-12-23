import React, { useState } from 'react'
import {Text} from 'react-native'
import Estilo from '../estilo'

import ContadorDisplay from './ContadorDisplay'
import ContadorBotoes from './ContadorBotoes'

export default props => {
    const [num, setNum] = useState(0)

    const inc = () => setNum(num + 1)
    const dec = () => setNum(num - 1)

    return (
        <React.Fragment>
            <Text style={Estilo.txtG}>Contador</Text>
            <ContadorDisplay num={num}/>
            <ContadorBotoes inc={inc} dec={dec}/>
        </React.Fragment>
    )
}

//Quando se tem uma arvore de componentes, 
//não é recomendado usar muitos elementos, no maximo 3, 
//ja que se torna muito complexa a comunicação entre eles. Ja que todos
//precisam se comunicar com o componente pai, e o pai precisa 
// se comunicar com todos os filhos.