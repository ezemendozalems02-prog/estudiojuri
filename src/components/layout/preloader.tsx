import { LogoMark } from "@/components/brand/logo";
import { site } from "@/config/site";

/**
 * Solo CSS, una vez por sesión y sin bloquear la carga: el contenido ya está
 * renderizado debajo. Sin JavaScript no se muestra.
 */
const script = `try{if(!sessionStorage.getItem("ll-intro")){sessionStorage.setItem("ll-intro","1");var d=document.documentElement;d.dataset.intro="";setTimeout(function(){delete d.dataset.intro},2600)}}catch(e){}`;

export function Preloader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <div className="preloader" aria-hidden="true">
        <LogoMark className="preloader__mark size-28" />
        <span className="preloader__line" />
        <span className="preloader__name font-serif text-2xl font-medium tracking-[0.28em] text-white uppercase">
          {site.name}
        </span>
      </div>
    </>
  );
}
