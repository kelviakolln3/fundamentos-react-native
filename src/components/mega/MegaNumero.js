import React from 'react'
import {Text, View, StyleSheet} from 'react-native'
import Estilo from '../estilo'

export default ({num}) => {
    return (
        <View style={style.Conteiner}>
            <Text style={[Estilo.txtG, style.Numero]}>
                {num}
            </Text>
        </View>
    )
}

const style = StyleSheet.create({
    Conteiner: {
        height: 50,
        width: 50,
        backgroundColor: '#000',
        margin: 5,
        borderRadius: 25,
        justifyContent: 'center'
        
    },
    Numero: {
        color: '#FFF'
    }
})