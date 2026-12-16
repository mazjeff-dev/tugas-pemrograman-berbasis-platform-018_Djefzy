<script lang="ts">
  import { login } from './lib/api'
  import type { User } from './lib/api'
  import CardComponent from './lib/components/CardComponent.svelte'
  import CardUtility from './lib/components/CardUtility.svelte'

  let loadingRole = $state<'ADMIN' | 'MAHASISWA' | null>(null)
  let errorRole = $state<'ADMIN' | 'MAHASISWA' | null>(null)
  let errorMessage = $state('')
  let currentUser = $state<User | null>(null)

  async function handleLogin(data: {
    nim: string
    password: string
    role: 'ADMIN' | 'MAHASISWA'
  }) {
    loadingRole = data.role
    errorRole = null
    errorMessage = ''

    try {
      const result = await login(data.nim, data.password)

      if (result.data.user.role !== data.role) {
        throw new Error('Peran akun tidak sesuai dengan pilihan login.')
      }

      localStorage.setItem('ruangku_token', result.data.token)
      currentUser = result.data.user
    } catch (err) {
      errorRole = data.role
      errorMessage = err instanceof Error ? err.message : 'Login gagal.'
    } finally {
      loadingRole = null
    }
  }

  function logout() {
    localStorage.removeItem('ruangku_token')
    currentUser = null
    errorRole = null
    errorMessage = ''
  }
</script>

<svelte:head>
  <title>Portal Praktikum Pertemuan 03</title>
  <meta name="description" content="Praktikum autentikasi dan otorisasi RuangKu" />
</svelte:head>

<main class="min-h-screen px-5 py-12">
  <div class="mx-auto max-w-5xl">
    <header class="mb-12 text-center">
      <div class="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 text-2xl font-bold text-white shadow-lg">
        RK
      </div>

      <p class="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
        RuangKu
      </p>

      <h1 class="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
        Portal Praktikum Pertemuan 03
      </h1>

      <p class="mt-3 text-slate-500">
        Sistem autentikasi dan otorisasi pengguna
      </p>
    </header>

    {#if currentUser}
      <section class="mx-auto max-w-xl rounded-3xl bg-white p-8 text-center shadow-xl">
        <div class="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-700">
          ✓
        </div>

        <h2 class="text-2xl font-bold text-slate-900">Login berhasil!</h2>
        <p class="mt-3 text-slate-500">Selamat datang, {currentUser.nama}.</p>

        <div class="mt-6 rounded-xl bg-slate-50 p-5 text-left">
          <p class="text-sm text-slate-500">NIM</p>
          <p class="font-semibold">{currentUser.nim}</p>

          <p class="mt-3 text-sm text-slate-500">Peran</p>
          <p class="font-semibold">{currentUser.role}</p>
        </div>

        <button
          onclick={logout}
          class="mt-7 w-full rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-700"
        >
          Keluar
        </button>
      </section>
    {:else}
      <section class="grid gap-6 md:grid-cols-2">
        <CardComponent
          title="Login Mahasiswa"
          description="Masuk sebagai pengguna mahasiswa."
          role="MAHASISWA"
          loading={loadingRole === 'MAHASISWA'}
          error={errorRole === 'MAHASISWA' ? errorMessage : ''}
          onLogin={handleLogin}
        />

        <CardComponent
          title="Login Administrator"
          description="Masuk untuk mengakses fitur administrator."
          role="ADMIN"
          loading={loadingRole === 'ADMIN'}
          error={errorRole === 'ADMIN' ? errorMessage : ''}
          onLogin={handleLogin}
        />
      </section>
    {/if}

    <section class="mt-10 grid gap-4 md:grid-cols-3">
      <CardUtility
        label="Autentikasi"
        value="JWT"
        description="Mengelola token autentikasi pengguna."
      />

      <CardUtility
        label="Keamanan"
        value="Bcrypt"
        description="Melindungi kata sandi dengan proses hash."
      />

      <CardUtility
        label="Teknologi"
        value="Tailwind Utility"
        description="Membangun tampilan melalui kelas utilitas CSS."
      />
    </section>

    <footer class="mt-12 text-center text-sm text-slate-400">
      RuangKu — Find Your Space. Make It Happen.
    </footer>
  </div>
</main>
