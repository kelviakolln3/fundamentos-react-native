/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './src/App'; //importacao do componente App.tsx ou tambem pode ser App.js
import { name as appName } from './app.json'; //Aqui pega do arquivo ./app.json o nome da aplicacao e coloca na variavel appName

AppRegistry.registerComponent(appName, () => App);


//Uma boa pratica e criar uma pasta src onde estara todos os componentes