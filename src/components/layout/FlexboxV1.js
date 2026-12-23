import React from 'react'
import {StyleSheet, View} from 'react-native'
import Quadrado from './Quadrado'

export default props => {
    return (
        <View style={style.FlexV1}>
            <Quadrado cor="#ff801a"/>
            <Quadrado cor="#50d1f6"/>
            <Quadrado cor="#dd22c1"/>
            <Quadrado cor="#8312ed"/>
            <Quadrado cor="#36c9a7"/>
        </View>
    )
}

const style = StyleSheet.create({
    FlexV1: {
        flexGrow: 1, 
        justifyContent: 'space-between',
        backgroundColor: '#000',
    }
})
//O flexGrow é a propriedade que define quanto do 
// espaço restante de um contêiner pai cada filho 
// deve ocupar ao longo do eixo principal.