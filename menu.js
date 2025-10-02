import React, { Component } from 'react';
import Login from './login';
import Registro from './registrodeestudiante';
import Mascota from './mascota';

// Componente principal que gestiona qué pantalla mostrar según el estado
export default class Menu extends Component {
    state = {
        muestraLogin: true,      // Muestra la pantalla de Login inicialmente
        muestraregistro: false,  // Pantalla de Registro de usuarios
        muestracarrusel: false,  // Pantalla del carrusel de camisetas
        token: ""                // Guarda el token de autenticación tras login
    };

    // Navegar a pantalla de registro
    navegararegistro = () => {
        this.setState({
            muestraLogin: false,
            muestraregistro: true,
            muestracarrusel: false
        });
    };

    // Navegar de registro a login
    navegararlogin = () => {
        this.setState({
            muestraLogin: true,
            muestraregistro: false,
            muestracarrusel: false
        });
    };

    // Navegar a carrusel después de login exitoso
    navegaracarrusel = () => {
        this.setState({
            muestraLogin: false,
            muestraregistro: false,
            muestracarrusel: true
        });
    };

    // Salir (cierra sesión) y volver a login
    salir = () => {
        this.setState({
            token: "",
            muestraLogin: true,
            muestraregistro: false,
            muestracarrusel: false
        });
    };

    render() {
        // Según las banderas de estado, renderizamos el componente correspondiente
        if (this.state.muestraLogin) {
            return (
                <Login
                    onLoginSuccess={(token) => {
                        // Cuando login tiene éxito, guardamos el token y vamos al carrusel
                        this.setState({ token });
                        this.navegaracarrusel();
                    }}
                    onIrRegistro={this.navegararegistro}
                />
            );
        }
        if (this.state.muestraregistro) {
            return (
                <Registro
                    muestralogin={this.navegararlogin}
                />
            );
        }
        if (this.state.muestracarrusel) {
            return (
                <Carrusel
                    token={this.state.token}
                    onSalir={this.salir}
                />
            );
        }
        return null;
    }
}
