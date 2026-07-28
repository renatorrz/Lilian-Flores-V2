import React, { useState } from "react";
import styles from "./RegisterPage.module.css";
import { MdEmail } from "react-icons/md";
import { MdLock } from "react-icons/md";
import { FaEye, FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

const RegisterPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      setError("Por favor, preencha todos os campos.");
      return;
    }

    if (password !== confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }

    console.log({ name, email, password });
    setError("");
  };

  return (
    <div className={styles.registerContent}>
      <h1>Criar Conta</h1>
      <form onSubmit={handleSubmit}>
        <div className={styles.inputGroup}>
          <div className={styles.inputControl}>
            <FaUser className={styles.icon} />
            <input
              type="text"
              placeholder="Digite seu nome"
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className={styles.inputControl}>
            <MdEmail className={styles.icon} />
            <input
              type="email"
              placeholder="Digite seu email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className={`${styles.inputControl} ${error ? styles.errorInput : ""}`}>
            <MdLock className={styles.icon} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Digite sua senha"
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              className={styles.passwordToggle}
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              <FaEye />
            </button>
          </div>
          <div className={`${styles.inputControl} ${error ? styles.errorInput : ""}`}>
            <MdLock className={styles.icon} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Confirme sua senha"
              onChange={(e) => setConfirmPassword(e.target.value)}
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
        <p className={styles.errorText}>{error || "\u00A0"}</p>
        <button className={styles.submitBtn} type="submit">
          Criar Conta
        </button>
        <p>
          Já tem uma conta? <Link to="/login">Faça login</Link>
        </p>
      </form>
    </div>
  );
};

export default RegisterPage;
