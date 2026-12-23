import { SafeAreaProvider } from 'react-native-safe-area-context'
import {Text, StyleSheet} from 'react-native'
import Estilo from '../estilo'

export default props => {
    return (
        <SafeAreaProvider style={style.Display}>
            <Text style={[Estilo.txtG, style.DisplayText]}>  
                {props.num}
            </Text>
        </SafeAreaProvider>
    )
}

const style = StyleSheet.create({
    Display: {
        backgroundColor: '#000',
        padding: 20,
        width: '80%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    DisplayText: {
        color: '#FFF'
    }
})