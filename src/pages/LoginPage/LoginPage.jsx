import React, { useState } from "react";
import styles from "./LoginPage.module.css";
import { MdEmail } from "react-icons/md";
import { MdLock } from "react-icons/md";
import { FaEye } from "react-icons/fa";
import { Link } from "react-router-dom";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault()
  }

  return (
    <div className={styles.loginContent}>
      <h1>Entrar</h1>
      <form>
        <div className={styles.inputGroup}>
          <div className={styles.inputControl}>
            <MdEmail className={styles.icon} />
            <input type="email" placeholder="Digite seu email" />
          </div>
          <div className={styles.inputControl}>
            <MdLock className={styles.icon} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Digite sua senha"
            />
            <button
              className={styles.passwordToggle}
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              <FaEye />
            </button>
          </div>
        </div>
        <Link className={styles.forgotPasswordLink} to="/forgot-password">
          <p>Esqueci a senha</p>
        </Link>
        <button className={styles.submitBtn} type="submit">
          Entrar
        </button>
        <p>
          Não tem uma conta? <Link to="/register">Cadastre-se</Link>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
