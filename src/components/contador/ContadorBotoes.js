import { SafeAreaProvider } from 'react-native-safe-area-context'
import { TouchableOpacity, StyleSheet, Text } from 'react-native'

export default props => {
    return (
        <SafeAreaProvider style={style.Botoes}>
            <TouchableOpacity onPress={props.inc}>
                <SafeAreaProvider style={style.Botao}>
                    <Text style={style.BotaoTexto}>+</Text>
                </SafeAreaProvider>
            </TouchableOpacity>
            <TouchableOpacity onPress={props.dec}>
                <SafeAreaProvider style={style.Botao}>
                    <Text style={style.BotaoTexto}>-</Text>
                </SafeAreaProvider>
            </TouchableOpacity>
        </SafeAreaProvider>
    )
}

const style = StyleSheet.create({
    Botoes: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 15,
        width: '80%',
    },
    Botao: {
        backgroundColor: '#000',
        padding: 10,
        borderRadius: 8,
        width: 100,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    BotaoTexto: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 25,
    }
})