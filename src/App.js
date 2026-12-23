//Sempre que for usar um trecho de jsx automaticamente vai precisar de um import do react
//Assim:
import {StyleSheet} from 'react-native'
import { SafeAreaProvider } from 'react-native-safe-area-context'

/* import Oficial, {Comp1, Comp2} from './components/Multi'
import Primeiro from './components/Primeiro'
import MinMax from './components/MinMax'
import Aleatorio from './components/Aleatorio'
import Titulo from './components/Titulo' 
import Contador from './components/Contador'
import Botao from './components/Botao'
import Pai from './components/direta/Pai'
import Pai from './components/indireta/Pai'
import ContadorV2 from './components/contador/ContadorV2'
import Diferenciar from './components/Diferenciar'
import ParImpar from './components/ParImpar'
import Familia from './components/relacao/Familia'
import Membro from './components/relacao/Membro'
import UsuarioLogado from './components/UsuarioLogado'
import ListaProdutos from './components/produtos/ListaProdutos'
import ListaProdutosV2 from './components/produtos/ListaProdutosV2'
import DigiteNome from './components/DigiteNome'
import FlexboxV1 from './components/layout/FlexboxV1'
import FlexboxV2 from './components/layout/FlexboxV2'
import FlexboxV3 from './components/layout/FlexboxV3'
import FlexboxV4 from './components/layout/FlexboxV4'
*/
import Mega from './components/mega/Mega'

export default () => (
    <SafeAreaProvider style={style.App}>
        {/* 
        <Titulo principal='Cadastro Produto' secundario='Tela de Cadastro do Produto'/>
        <Oficial/>
        <Comp1/>
        <Comp2/>
        <Primeiro/>
        passando props numericas, nao precisa de aspas
        <MinMax min={10} max={20}/>
        passando props string, precisa de aspas
        <MinMax min='2' max='9999'/> 
        <Aleatorio min={1} max={60}/> 
        <Contador inicial={5} passo={10}/>
        <Botao/>
        <Pai/>
        <Pai/>
        <ContadorV2/>
        <Diferenciar/>
        <ParImpar num={27}/>
        <Familia>
            <Membro nome="Bia" sobrenome="Arruda"/>
            <Membro nome="Carlos" sobrenome="Arruda"/>
        </Familia>
        <Familia>
            <Membro nome="Ana" sobrenome="Silva"/>
            <Membro nome="Julia" sobrenome="Silva"/>
            <Membro nome="Gui" sobrenome="Silva"/>
            <Membro nome="Rebeca" sobrenome="Silva"/>
        </Familia>
        <UsuarioLogado usuario={{nome: 'Gui', email: 'gui@gui.com'}}/>
        <UsuarioLogado usuario={{nome: 'Ana'}}/>
        <UsuarioLogado usuario={{email: 'carlos@empresa.com'}}/>
        <UsuarioLogado usuario={null}/>
        <UsuarioLogado usuario={{}}/>
        <ListaProdutos/>
        <ListaProdutosV2/>
        <DigiteNome/>
        <FlexboxV1/>
        <FlexboxV2/>
        <FlexboxV3/>
        <FlexboxV4/>
        */}
        <Mega qtdeNumeros={7}/>
    </SafeAreaProvider>
)

const style = StyleSheet.create({
    App: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    }
})

//tambem daria pra exportar o componente direto assim:
/* export default function() {
    return <Text>Primeiro Componente!</Text>
} */
//Ou
/* export default () => {
    return <Text>Primeiro Componente!</Text>
} */

//Ou
/* export default () => <Text>Primeiro Componente!</Text>*/

//funcao anonima
/* const App = function() {
    return <Text>Primeiro Componente</Text>
} */
/* function App() {
    return <SafeAreaProvider><Primeiro/></SafeAreaProvider>
} */