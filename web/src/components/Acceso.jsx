/** Actividades A05, A10.
 * Formulario de acceso y registro de clientes con control de visibilidad de contraseña.
 */
import React, { useState } from 'react';
import { api } from '../api';
// El formulario comparte las credenciales entre registro e inicio de sesión.
export default function Acceso({ busy, msg, run, refresh, setMsg }) {
    const [visible, setVisible] = useState(false);
    function ingresar(evento) {
        evento.preventDefault();
        const datos = Object.fromEntries(new FormData(evento.currentTarget));
        run(async () => { await api('login', 'POST', datos); await refresh(); });
    }
    function registrar(evento) {
        const formulario = evento.currentTarget.form;
        if (!formulario.reportValidity())
            return;
        const datos = Object.fromEntries(new FormData(formulario));
        run(async () => {
            await api('register', 'POST', datos);
            setMsg('Cliente registrado. Inicia sesión.');
        });
    }
    return <main className="login">
        <h1>Agua Loja</h1>
        <p>Distribución por cisternas</p>
        <form onSubmit={ingresar}>
            <label>Correo<input name="email" type="email" required/></label>
            <label>Contraseña<input name="password" type={visible ? 'text' : 'password'} minLength={8} maxLength={128} required/></label>
            <label><input type="checkbox" checked={visible} onChange={e => setVisible(e.target.checked)}/> Mostrar contraseña</label>
            <button disabled={busy}>Iniciar sesión</button>
            <button type="button" disabled={busy} onClick={registrar}>Registrar cliente</button>
        </form>
        <p role="status">{msg}</p>
    </main>;
}
