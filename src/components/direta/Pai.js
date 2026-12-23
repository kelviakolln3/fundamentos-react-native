import React from 'react'
import Filho from './Filho'

//Isso é chamado de comunicação direta, 
//pois o pai está passando props para o filho
//O filho não precisa saber de onde vem os valores, ele só vai receber
//O pai é quem vai decidir o que passar para o filho
//O pai é dependente do filho, mas o filho não é dependente do pai

export default props => {
    let x = 13
    let y = 7
    return (
        <React.Fragment>
            <Filho a={x} b={y}/>
            <Filho a={x + 200} b={y + 100}/>
        </React.Fragment>
    )
}