<script lang="ts">
  interface Props {
    title: string
    description: string
    role: 'ADMIN' | 'MAHASISWA'
    loading: boolean
    error: string
    onLogin: (data: {
      nim: string
      password: string
      role: 'ADMIN' | 'MAHASISWA'
    }) => void
  }

  let { title, description, role, loading, error, onLogin }: Props = $props()

  let nim = $state('')
  let password = $state('')

  function submitForm(event: SubmitEvent) {
    event.preventDefault()
    onLogin({ nim, password, role })
  }
</script>

<article class="login-card">
  <div class="card-icon">{role === 'ADMIN' ? 'A' : 'M'}</div>

  <h2>{title}</h2>
  <p class="description">{description}</p>

  <form onsubmit={submitForm}>
    <div class="form-group">
      <label for="nim-{role}">NIM</label>
      <input
        id="nim-{role}"
        type="text"
        bind:value={nim}
        placeholder="Masukkan NIM"
        autocomplete="username"
        required
      />
    </div>

    <div class="form-group">
      <label for="password-{role}">Kata sandi</label>
      <input
        id="password-{role}"
        type="password"
        bind:value={password}
        placeholder="Masukkan kata sandi"
        autocomplete="current-password"
        required
      />
    </div>

    {#if error}
      <p class="error-message">{error}</p>
    {/if}

    <button type="submit" disabled={loading}>
      {loading ? 'Memproses...' : 'Masuk'}
    </button>
  </form>
</article>

<style>
  .login-card {
    padding: 28px;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 24px;
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
    transition: transform 0.25s, box-shadow 0.25s;
  }

  .login-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 32px rgba(15, 23, 42, 0.12);
  }

  .card-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    margin-bottom: 24px;
    color: #4338ca;
    background: #eef2ff;
    border-radius: 14px;
    font-size: 20px;
    font-weight: 800;
  }

  h2 {
    color: #0f172a;
    font-size: 20px;
    font-weight: 700;
  }

  .description {
    min-height: 40px;
    margin-top: 8px;
    color: #64748b;
    font-size: 14px;
    line-height: 1.6;
  }

  form {
    display: grid;
    gap: 18px;
    margin-top: 24px;
  }

  .form-group {
    display: grid;
    gap: 8px;
  }

  label {
    color: #334155;
    font-size: 14px;
    font-weight: 600;
  }

  input {
    width: 100%;
    box-sizing: border-box;
    padding: 12px 14px;
    border: 1px solid #cbd5e1;
    border-radius: 12px;
    outline: none;
  }

  input:focus {
    border-color: #4f46e5;
    box-shadow: 0 0 0 3px #e0e7ff;
  }

  button {
    padding: 13px;
    color: white;
    background: #1e293b;
    border: none;
    border-radius: 12px;
    font-weight: 700;
    cursor: pointer;
  }

  button:hover {
    background: #4338ca;
  }

  button:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  .error-message {
    color: #dc2626;
    font-size: 13px;
  }
</style>
