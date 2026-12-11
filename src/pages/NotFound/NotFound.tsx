import styles from "./NotFound.module.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import Navbar from "../../components/Navbar";

const CARACTERES =
  "ｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾁﾃﾄﾅﾆﾇﾈﾊﾋﾎﾏﾐﾑﾒﾓﾔﾕﾗﾘﾜ0123456789";
const TAMANHO_FONTE = 16;

export default function NotFound() {
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const anterior = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = anterior;
    };
  }, []);

  // animacao da chuva de codigo da matrix
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduzirMovimento = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let gotas: number[] = [];

    const desenharFrame = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#00ff41";
      ctx.font = `${TAMANHO_FONTE}px monospace`;

      for (let i = 0; i < gotas.length; i++) {
        const caractere =
          CARACTERES[Math.floor(Math.random() * CARACTERES.length)];
        ctx.fillText(caractere, i * TAMANHO_FONTE, gotas[i] * TAMANHO_FONTE);

        if (gotas[i] * TAMANHO_FONTE > canvas.height && Math.random() > 0.975) {
          gotas[i] = 0;
        }
        gotas[i]++;
      }
    };

    const ajustarTamanho = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;

      const colunas = Math.floor(canvas.width / TAMANHO_FONTE);
      gotas = Array.from({ length: colunas }, () => Math.random() * -50);

      if (reduzirMovimento) {
        for (let i = 0; i < 60; i++) desenharFrame();
      }
    };

    ajustarTamanho();
    window.addEventListener("resize", ajustarTamanho);

    const intervalo = reduzirMovimento
      ? undefined
      : window.setInterval(desenharFrame, 50);

    return () => {
      window.removeEventListener("resize", ajustarTamanho);
      if (intervalo !== undefined) window.clearInterval(intervalo);
    };
  }, []);

  return (
    <div className={styles.raiz}>
      <Navbar variante="matrix" />
      <main className={styles.pagina}>
        <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />

        <section className={styles.conteudo}>
          <span className={styles.codigo}>404</span>
          <h2 className={styles.codigoTitulo}>NOT FOUND</h2>
          <h1 className={styles.titulo}>Erro na Matrix?</h1>
          <p className={styles.descricao}>
            A página que você procura não faz parte desta realidade.
          </p>
          <div className={styles.botoes}>
            <button className={styles.botao} onClick={() => navigate("/")}>
              Início
            </button>
            <button className={styles.botao2} onClick={() => navigate("/filmes")}>
              Filmes
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}