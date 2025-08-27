import { useState } from "react"
import { useNavigate } from "react-router"

export default function RegisterPage() {
  const navigate = useNavigate()

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  function handleRegister() {
    if (!username || !password || !confirmPassword) {
      alert("Preencha todos os campos!")
      return
    }

    if (password !== confirmPassword) {
      alert("As senhas não coincidem!")
      return
    }

    // Aqui você pode salvar o usuário (API, localStorage, etc.)
    alert("Usuário cadastrado com sucesso!")

    // Depois de cadastrar, redireciona para login
    navigate("/login")
  }

  return (
    <div className="page">
      <header>
        <h3>Página de Cadastro</h3>
      </header>

      <main>
        <div className="div-input">
          <span>Nome de usuário:</span>
          <input
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>

        <div className="div-input">
          <span>Senha:</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>

        <div className="div-input">
          <span>Repita a senha:</span>
          <input
            type="password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
          />
        </div>
      </main>

      <footer>
        <button onClick={handleRegister}>Cadastrar</button>
      </footer>
    </div>
  )
}
