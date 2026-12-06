import { Burst } from "@/components/v3/ink";

/**
 * Abertura da primeira visita: o Hermes grande no centro, sobre o ink, e
 * depois voa até o lugar dele no hero (FLIP: mede a imagem do hero e anima
 * só transform e opacity).
 *
 * Quem liga é o script do <head> (layout.tsx), que põe `abre` no <html>
 * antes da pintura só na home, sem âncora, sem `?still`, sem
 * prefers-reduced-motion e uma vez por sessão. Sem JS a classe não existe e
 * o overlay fica em display none. O CSS (ink.css) ainda o esconde sozinho
 * em 2,5s, e o próprio script do <head> tira a classe em 3s, se algo falhar.
 *
 * O voo roda num script inline logo depois do overlay, sem esperar o React
 * hidratar. Ele só usa Web Animations e classList do <html>, então não mexe
 * em atributo que a hidratação confere.
 *
 * A imagem é o mesmo <picture> do hero, com os mesmos arquivos: o navegador
 * reaproveita o download do preload e o LCP não ganha requisição.
 */
const VOO = `(function(){
var h=document.documentElement;if(!h.classList.contains("abre"))return;
var ov=document.getElementById("abertura"),fig=ov&&ov.querySelector("img"),alvo=document.querySelector("#hero img.eg");
var fim=function(){h.classList.remove("abre");removeEventListener("pointerdown",fim);removeEventListener("keydown",fim)};
if(!fig||!alvo){fim();return}
addEventListener("pointerdown",fim);addEventListener("keydown",fim);
var foi=false;
var voa=function(){if(foi||!h.classList.contains("abre"))return;foi=true;
var a=alvo.getBoundingClientRect(),b=fig.getBoundingClientRect();
if(!b.width){fim();return}
var e="cubic-bezier(.22,1,.36,1)",o={duration:900,easing:e,fill:"forwards"};
fig.animate([{transform:"none"},{transform:"translate("+(a.left-b.left)+"px,"+(a.top-b.top)+"px) scale("+a.width/b.width+")"}],o).onfinish=fim;
ov.querySelectorAll(".ab-fundo").forEach(function(f){f.animate([{opacity:1},{opacity:0}],o)})};
var pronto=function(){setTimeout(voa,Math.max(0,400-performance.now()))};
if(fig.complete&&fig.naturalWidth)pronto();else fig.addEventListener("load",pronto);
setTimeout(voa,Math.max(0,1600-performance.now()))})();`;

export function Abertura() {
  return (
    <>
      <div id="abertura" aria-hidden="true" className="abertura">
        <div className="ab-fundo absolute inset-0 bg-ink" />
        <div className="ab-palco relative">
          <div data-drawn="" className="absolute inset-0">
            <Burst
              viewBox="0 0 600 740"
              cx={300}
              cy={300}
              r={250}
              n={72}
              min={20}
              max={110}
              seed={7}
              ring
              opacity={0.45}
              delay={0.1}
              dur={1.2}
              className="ab-fundo"
              style={{ inset: 0, width: "100%", height: "100%" }}
            />
          </div>
          <picture className="contents">
            <source media="(max-width: 760px)" srcSet="/v3/hermes-m.webp" />
            <img
              src="/v3/hermes.webp"
              alt=""
              width={600}
              height={740}
              draggable={false}
              className="relative block h-full w-full origin-top-left"
            />
          </picture>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: VOO }} />
    </>
  );
}
