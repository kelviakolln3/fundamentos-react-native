import React from 'react'
import { Button } from 'react-native'

export default props => {
    function gerarNumero(min, max) {
        const n = parseInt(Math.random() * (max - min), 10) + min
        return n
    }
    return (
        <Button 
            title="Executar"
            onPress={function() {
                const n = gerarNumero(props.min, props.max)
                props.funcao(n, 'O valor gerado foi: ')
            }}
        />
    )
}