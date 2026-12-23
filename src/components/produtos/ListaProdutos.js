import React from 'react'
import {Text} from 'react-native'
import Estilo from '../estilo'

import produtos from './Produtos'

export default props => {
    function obterLista() {
        return produtos.map(p => {
            return (
                <Text key={p.id}> 
                    {p.id}) {p.nome} tem R$ {p.preco}
                </Text>
            )
        })
    }

    return (
        <>
            <Text style={Estilo.txtG}>Lista de Produtos</Text>
            {obterLista()}
        </>
    )
}
//No react native toda a lista deve ter uma key unica, 
// por que ele precisa identificar cada elemento da lista, 
// para saber qual elemento foi alterado, adicionado ou removido.