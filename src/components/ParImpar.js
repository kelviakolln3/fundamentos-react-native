import {Text, View} from 'react-native'
import Estilo from './estilo'

export default ({num = 0}) => {
    return (
        <View>
            <Text style={Estilo.txtG}>O resultado é:</Text>
            <Text style={Estilo.txtG}>
                {num % 2 === 0 ? 'Par' : 'Ímpar'}
            </Text>
        </View>
    )
}
//Se não quiser renderizar nada, pode retornar false, 
//mas não é recomendado. 
//Melhor renderizar um texto vazio ou algo do tipo.