import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.bf8p9330v {
  d: path("M13.44 15.87h-1.3l-.25 1.37h1.3z");
}

.devgwt5zn {
  d: path("M12.64 23.23h1.11l.22-1.18h-1.11z");
}

.gu80vrpww {
  d: path("M10.62 23.6h.75l.14-.79h-.74z");
}

.htq1abbyx {
  fill: var(--svg-color--ec8e91, #ec8e91);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.i9lyz4vsc {
  d: path("m7.77 17.52l-.18 1h.94l.19-1z");
}

.jm3yf0jwv {
  d: path("M16.76 20.54h-1.53l-.3 1.62h1.53z");
}

.jnf3rdbmj {
  stop-color: var(--svg-color--c22127, #c22127);
}

.ka965jbwp {
  d: path("M10.97 21.68h1.24l.24-1.31H11.2z");
}

.mkf7dabyu {
  d: path("M10.54 15.87H9.5l-.2 1.1h1.04z");
}

.pavrwcywj {
  d: path("M6.36 20.64h.78l.16-.83h-.8z");
}

.pl-wr9xct {
  stop-color: var(--svg-color--b52127, #b52127);
}

.qjh51xn-l {
  stop-color: var(--svg-color--451f25, #451f25);
}

.r6jt1s4za {
  stop-color: var(--svg-color--792026, #792026);
}

.ri7wi3bih {
  d: path("M11.36 18.3h-1l-.2 1.06h1z");
}

.s_en2nbaw {
  stop-color: var(--svg-color--531f25, #531f25);
}

.s-6a1p0oa {
  d: path("M14 24.86h.87l.17-.92h-.87z");
}

.v_dkcdclw {
  d: path("M8.6 21.43h.74l.14-.78h-.74z");
}

.vt7tovbjz {
  d: path("M27.7 21.18a6 6 0 0 0-3.65-1.98a10 10 0 0 0-3.58.09a8 8 0 0 1-.08 2.74c-.77-8.22-6.22-8.65-9.76-9.06a7.3 7.3 0 0 1 3.2 2.46h1.12l-.2 1.14h.63l-.16.88l.06.11h-.77l-.15.77H13.1l-.31 1.6h1.5l.11-.53h1.48l.22-1.15h.66l-.18 1.02h.91l-.21 1.22h1l-.33 1.85h-.27l-.14.76h-1.22l-.27 1.5h1.41l.08-.46h1.12l-.27 1.56h-.94a19 19 0 0 1-.66 5.3c3.01-.84 4.57-5.07 8.27-6.76c3.2-1.47 6 0 5.94-.6c-.1-1.1-2.61-2.32-3.3-2.47m-2.9-.1c-.64-.58.63-.47 1.58.3a2 2 0 0 1-1.59-.3");
}

.zkwbr4b1p {
  d: path("M5 18.78h.74L5.9 18h-.75z");
}

.zsmr80bjx {
  fill: var(--svg-color--ec8e91, #ec8e91);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><defs><linearGradient id="SVG0x5QLb3o" x1="20.81" x2="20.81" y1="19.03" y2="1" gradientTransform="matrix(1 0 0 -1 0 32)" gradientUnits="userSpaceOnUse"><stop offset="0" class="jnf3rdbmj"/><stop offset=".09" class="pl-wr9xct"/><stop offset=".52" class="r6jt1s4za"/><stop offset=".83" class="s_en2nbaw"/><stop offset="1" class="qjh51xn-l"/></linearGradient><linearGradient id="SVGC7mwEbEM" x1="12.67" x2="12.67" y1="16.13" y2="14.76" href="#SVG0x5QLb3o"/><linearGradient id="SVGfKUYCcRJ" x1="11.71" x2="11.71" y1="11.63" y2="10.32" href="#SVG0x5QLb3o"/><linearGradient id="SVGOZdXwdZG" x1="15.84" x2="15.84" y1="11.46" y2="9.84" href="#SVG0x5QLb3o"/><linearGradient id="SVGu5gnkyDV" x1="8.15" x2="8.15" y1="14.48" y2="13.48" href="#SVG0x5QLb3o"/><linearGradient id="SVGAx8RXdoQ" x1="9.92" x2="9.92" y1="16.13" y2="15.03" href="#SVG0x5QLb3o"/><linearGradient id="SVGKNjVIe8S" x1="6.83" x2="6.83" y1="12.19" y2="11.36" href="#SVG0x5QLb3o"/><linearGradient id="SVG6K5UJcJo" x1="13.31" x2="13.31" y1="9.95" y2="8.77" href="#SVG0x5QLb3o"/><linearGradient id="SVGIecrleIo" x1="14.52" x2="14.52" y1="8.06" y2="7.14" href="#SVG0x5QLb3o"/><linearGradient id="SVGxfLNuehZ" x1="9.04" x2="9.04" y1="11.35" y2="10.57" href="#SVG0x5QLb3o"/><linearGradient id="SVGYBidobsQ" x1="5.44" x2="5.44" y1="14.01" y2="13.22" href="#SVG0x5QLb3o"/><linearGradient id="SVGpvRvDcVV" x1="11.07" x2="11.07" y1="9.19" y2="8.4" href="#SVG0x5QLb3o"/><linearGradient id="SVGh2UDYdmZ" x1="10.76" x2="10.76" y1="13.7" y2="12.64" href="#SVG0x5QLb3o"/></defs><path class="htq1abbyx"/><path class="zsmr80bjx"/><path fill="url(#SVG0x5QLb3o)" transform="translate(-1.1 -1.1)" class="vt7tovbjz"/><path fill="url(#SVGC7mwEbEM)" transform="translate(-1.1 -1.1)" class="bf8p9330v"/><path fill="url(#SVGfKUYCcRJ)" transform="translate(-1.1 -1.1)" class="ka965jbwp"/><path fill="url(#SVGOZdXwdZG)" transform="translate(-1.1 -1.1)" class="jm3yf0jwv"/><path fill="url(#SVGu5gnkyDV)" transform="translate(-1.1 -1.1)" class="i9lyz4vsc"/><path fill="url(#SVGAx8RXdoQ)" transform="translate(-1.1 -1.1)" class="mkf7dabyu"/><path fill="url(#SVGKNjVIe8S)" transform="translate(-1.1 -1.1)" class="pavrwcywj"/><path fill="url(#SVG6K5UJcJo)" transform="translate(-1.1 -1.1)" class="devgwt5zn"/><path fill="url(#SVGIecrleIo)" transform="translate(-1.1 -1.1)" class="s-6a1p0oa"/><path fill="url(#SVGxfLNuehZ)" transform="translate(-1.1 -1.1)" class="v_dkcdclw"/><path fill="url(#SVGYBidobsQ)" transform="translate(-1.1 -1.1)" class="zkwbr4b1p"/><path fill="url(#SVGpvRvDcVV)" transform="translate(-1.1 -1.1)" class="gu80vrpww"/><path fill="url(#SVGh2UDYdmZ)" transform="translate(-1.1 -1.1)" class="ri7wi3bih"/>`,
		"fallback": "vscode-icons:folder-type-ravendb-opened",
	});
}

export default Component;
