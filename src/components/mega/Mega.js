import React, { Component } from 'react'
import { Button, Text, TextInput, View } from 'react-native'
import Estilo from '../estilo'
import MegaNumero from './MegaNumero'

//Mega é uma classe que extende component, ou seja
//ela também é um componente
export default class Mega extends Component {
    state = {
        qtdeNumeros: this.props.qtdeNumeros,
        numeros: []
    }

    //Para inicializar o estado pode ser também assim:
    /* constructor(props) {
        super(props)
 
        this.state = {
            qtdeNumeros: props.qtdeNumeros
        }
    } */

    alterarQtdeNumero = (qtde) => {
        //Sempre que for alterar o estado deve-se usar a função setState
        this.setState({qtdeNumeros: +qtde})
    }

    gerarNumeroNaoContido = nums => {
        const novo = parseInt(Math.random() * 60) + 1
        return nums.includes(novo) ? this.gerarNumeroNaoContido(nums) : novo
    }

    gerarNumeros = () => {
        const numeros = Array(this.state.qtdeNumeros)
            .fill()
            .reduce(n => [...n, this.gerarNumeroNaoContido(n)], [])
            .sort((a, b) => a - b)
        this.setState({numeros})
    }

    //A geração da lista também pode ser assim:
    /* gerarNumeros = () => {
        const { qtdeNumeros } = this.state
        const numeros = []
        for (let i = 0; i < qtdeNumeros; i++) {
            const n = this.gerarNumeroNaoContido(numeros)
            numeros.push(n)
        }
        numeros.sort((a, b) => a - b)
        this.setState({numeros})
    } */

    exibirNumeros = () => {
        const nums = this.state.numeros
        return nums.map(num => {
            return <MegaNumero key={num} num={num}/>
        })
    }

    render() {
        return (
            <>
                <Text style={Estilo.txtG}>
                    Gerador de Mega-Sena
                </Text>
                <TextInput
                    keyboardType='numeric'
                    style={{borderBottomWidth: 1}}
                    placeholder='Qtde de Números'
                    value={`${this.state.qtdeNumeros}`}
                    onChangeText={this.alterarQtdeNumero}
                />
                <Button
                    title='Gerar'
                    onPress={this.gerarNumeros}
                />
                <View style={{
                    flexDirection: 'row',
                    flexWrap:'wrap',
                    justifyContent: 'center',
                    marginTop: 20
                }}>
                    {this.exibirNumeros()}
                </View>
            </>
        )
    }
}