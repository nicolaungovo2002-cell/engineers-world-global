'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { supabase } from './lib/supabase';

export default function Home() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [user, setUser] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [content, setContent] = useState('');
  const [msg, setMsg] = useState(
    'Connect. Learn. Innovate. Build the Future.'
  );

  async function load() {
    const { data, error } = await supabase
      .from('posts')
      .select('id,content,created_at,profiles(full_name)')
      .order('created_at', { ascending: false })
      .limit(30);

    if (error) {
      setMsg(error.message);
    } else {
      setPosts(data || []);
    }
  }

  useEffect(() => {
    supabase.auth.getUser().then(({ data, error }) => {
      if (!error) setUser(data.user);
    });

    load();

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => data.subscription.unsubscribe();
  }, []);

  async function signup(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name }
      }
    });

    setMsg(
      error
        ? error.message
        : 'Registo enviado. Confirma o teu e-mail, se solicitado.'
    );
  }

  async function signin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    setMsg(error ? error.message : 'Sessão iniciada.');
  }

  async function publish(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!user || !content.trim()) return;

    const { error } = await supabase.from('posts').insert({
      user_id: user.id,
      content: content.trim()
    });

    if (error) {
      setMsg(error.message);
    } else {
      setContent('');
      setMsg('Publicação criada.');
      load();
    }
  }

  return (
    <main className="min-h-screen">
      <header className="border-b border-blue-900 bg-[#091b33] px-5 py-5">
        <div className="mx-auto max-w-5xl text-xl font-black">
          ENGINEERS <span className="text-sky-400">WORLD</span>
          <div className="text-xs font-normal text-slate-400">
            GLOBAL ENGINEERING NETWORK
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-5xl gap-6 px-5 py-10 md:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-widest text-sky-400">
            Connect. Learn. Innovate. Build the Future.
          </p>

          <h1 className="mt-3 text-4xl font-black">
            O futuro da engenharia constrói-se em conjunto.
          </h1>

          <p className="mt-5 text-slate-300">
            Uma comunidade para estudantes, engenheiros, professores,
            investigadores e empresas partilharem conhecimento e oportunidades.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {[
              'Engenharia Civil',
              'Engenharia Informática',
              'Engenharia Mecânica',
              'Engenharia Eléctrica',
              'Engenharia Química',
              'Projectos e inovação'
            ].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-blue-900 bg-[#0d2039] p-4 text-sm"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-blue-800 bg-[#0c1e35] p-5">
          <h2 className="text-xl font-bold">
            {user ? 'Bem-vindo à comunidade!' : 'Entra na ENGINEERS WORLD'}
          </h2>

          {!user ? (
            <div className="mt-5 space-y-3">
              <form onSubmit={signup} className="space-y-3">
                <input
                  required
                  className="w-full rounded-lg bg-[#071426] p-3"
                  placeholder="Nome completo"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <input
                  required
                  className="w-full rounded-lg bg-[#071426] p-3"
                  type="email"
                  placeholder="E-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <input
                  required
                  minLength={6}
                  className="w-full rounded-lg bg-[#071426] p-3"
                  type="password"
                  placeholder="Palavra-passe"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <button
                  type="submit"
                  className="w-full rounded-lg bg-sky-500 p-3 font-bold text-slate-950"
                >
                  Criar conta
                </button>
              </form>

              <form onSubmit={signin}>
                <button
                  type="submit"
                  className="w-full rounded-lg border border-sky-500 p-3 text-sky-300"
                >
                  Iniciar sessão
                </button>
              </form>
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              <p className="text-sm text-slate-300">
                Sessão iniciada como {user.email}
              </p>

              <form onSubmit={publish} className="space-y-3">
                <textarea
                  className="min-h-28 w-full rounded-lg bg-[#071426] p-3"
                  placeholder="Partilha uma ideia ou projecto..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />

                <button
                  type="submit"
                  className="w-full rounded-lg bg-sky-500 p-3 font-bold text-slate-950"
                >
                  Publicar
                </button>
              </form>

              <button
                onClick={() => supabase.auth.signOut()}
                className="text-sm text-slate-400 underline"
              >
                Terminar sessão
              </button>
            </div>
          )}

          <p className="mt-4 text-sm text-slate-400">{msg}</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-16">
        <h2 className="mb-4 text-2xl font-bold">
          Publicações da comunidade
        </h2>

        {posts.length > 0 ? (
          posts.map((post) => (
            <article
              key={post.id}
              className="mb-3 rounded-xl border border-blue-900 bg-[#0c1e35] p-5"
            >
              <b className="text-sky-300">
                {post.profiles?.full_name || 'Membro ENGINEERS WORLD'}
              </b>

              <p className="mt-2">{post.content}</p>
            </article>
          ))
        ) : (
          <p className="rounded-xl border border-dashed border-slate-700 p-6 text-slate-400">
            Ainda não há publicações.
          </p>
        )}
      </section>
    </main>
  );
      }
