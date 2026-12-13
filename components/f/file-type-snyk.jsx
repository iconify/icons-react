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
		"content": `<style>.a-8pp_bci {
  fill: var(--svg-color--073251, #073251);
  d: path("M17.45 23.6c0 1.24-.7 1.57-1.44 1.57s-1.43-.33-1.43-1.55");
}

.c5vmb3xuh {
  fill: var(--svg-color--53537a, #53537a);
  d: path("m11.25 26l4.74 3.17v-15.6l-4.1 6.1Z");
}

.cd60myzla {
  fill: var(--svg-color--333152, #333152);
  d: path("M13.8 16.13h-.35c.05 0 .07.1.06.16a.2.2 0 0 1-.2.16a.3.3 0 0 0 .28.23a.3.3 0 0 0 .37-.25c.02-.12-.05-.3-.15-.3");
}

.cfdwgtb-f {
  d: path("M16 11.14a8 8 0 0 0-2.4.4s-.6-2.8-.9-3.75c0 0-.4 3-1.9 4.45a2.3 2.3 0 0 1 .1 1.2s-.55 4.3-.3 4.85a3 3 0 0 0 .4.8l.6.4l1.72-.44l1.31-1.38l.23 4l1 1.4v-.06h.16V11.14Z");
}

.e7icxwvih {
  fill: var(--svg-color--3b3b63, #3b3b63);
}

.e9ekxkblq {
  fill: var(--svg-color--53537a, #53537a);
  d: path("M11.9 16.1h3.6v-.3h-3.6Z");
}

.epl5mibdg {
  fill: var(--svg-color--bc9375, #bc9375);
  d: path("M18 24.2c0 1.05-1 1.6-2 1.6s-2-.54-2-1.6");
}

.fkojapftb {
  fill: var(--svg-color--fff, #fff);
  d: path("M12.84 16.13v.02a.74.74 0 0 0 1.48 0v-.02z");
}

.g3gjwwbaa {
  fill: var(--svg-color--333152, #333152);
  d: path("M14.3 16.1h-1.95v.05a1.3 1.3 0 0 0 2.58 0v-.02z");
}

.goq1z-blx {
  fill: var(--svg-color--c6c6c6, #c6c6c6);
  d: path("M16.05 8.8v20.3l8.7-5.76V9.9a29 29 0 0 0-8.7-1.12");
}

.hnsvb0bbg {
  d: path("m16 11.7l-2.2-.1l-.7-1.1l-.8-5.3s-2.4 4.16-2.4 5.5l1 2.5s-.5 4.3-.3 4.8a20 20 0 0 0 1.9 2.45a9 9 0 0 0 .4 2.7a1.75 1.75 0 0 0 1.7 1.1a1.6 1.6 0 0 0 1.4-.84Z");
}

.i2lgf6b-v {
  fill: var(--svg-color--dbdbdb, #dbdbdb);
  d: path("m15.9 29.1l-8.7-5.76V9.9a29 29 0 0 1 8.74-1.12a29 29 0 0 1 8.7 1.1v13.5Z");
}

.jfgdgn__y {
  fill: var(--svg-color--fff, #fff);
  d: path("M22.58 8.65a35 35 0 0 0-2.25-4.6l-.18-.31l-.35-.63L19.15 2l-.92 5.95l-.03.22q-1-.05-2.2-.05t-2.19.05l-.03-.22l-.32-2.08l-.6-3.87l-.66 1.11l-.47.84l-.06.1A35 35 0 0 0 9.4 8.66a20 20 0 0 0-2.8.66V23.8L16 30l9.39-6.21V9.32a20 20 0 0 0-2.8-.67");
}

.mblzfcb6y {
  fill: var(--svg-color--fff, #fff);
  d: path("M16 24.75q-1.14 0-1.14-1.6h.4c-.03 1.26.5 1.26.75 1.26s.78 0 .78-1.27h.4q-.03 1.62-1.18 1.61");
}

.mnwpixble {
  fill: var(--svg-color--3b3b63, #3b3b63);
  d: path("m20.76 25.97l-.74-6.1h-4.05v9.3Z");
}

.nvakqkmpa {
  fill: var(--svg-color--3b3b63, #3b3b63);
  d: path("M20.04 19.9h-4.05v-6.3l-4.1 6.1l-.64 6.3l4.68 3.13l.06.04l4.8-3.19Z");
}

.o_orjcb6s {
  d: path("M18.92 15.59c.08-.08.78-.82-.16-.82a2.3 2.3 0 0 0-1.62.82h1.8Z");
}

.sla_o_bvb {
  fill: var(--svg-color--53537a, #53537a);
}

.u5b2swckg {
  d: path("M16.72 22.6c-.12-.21-.29-.25-.37-.09a.8.8 0 0 0 .1.68c.13.2.3.25.37.1a.8.8 0 0 0-.1-.7");
}

.xjaebbjrm {
  fill: var(--svg-color--d8b7a0, #d8b7a0);
}

.z__rsqb-b {
  fill: var(--svg-color--333152, #333152);
  d: path("M21.22 11.7a9 9 0 0 1-1.4-3.77l.2-1.23a16 16 0 0 1 1.64 3.91Zm-.26 6.18a18 18 0 0 1-1.78 2.3l-.11.12v.2a8 8 0 0 1-.41 2.5a1.3 1.3 0 0 1-1.22.83a1.1 1.1 0 0 1-.98-.6l-.04-.5h-.8l-.06.5a1.1 1.1 0 0 1-.98.6a1.3 1.3 0 0 1-1.22-.83a8 8 0 0 1-.4-2.54v-.16l-.12-.13a19 19 0 0 1-1.77-2.29a28 28 0 0 1 .3-4.6v-.1l-.17-.48a6 6 0 0 0 1.4-2.3v.2l1.01 1.57l.4-.16a6 6 0 0 1 2-.4a6 6 0 0 1 2 .4l.4.16l1-1.5v-.3a6 6 0 0 0 1.4 2.3l-.2.5v.1a28 28 0 0 1 .3 4.6Zm-5.56 6.7l.35-.19l.26.03l.25-.02a2 2 0 0 0 .36.18a1.1 1.1 0 0 1-1.2 0m.6.98c-.54 0-1.3-.23-1.5-.82h.1l.26-.02a1.4 1.4 0 0 0 1.13.46a1.4 1.4 0 0 0 1.14-.46l.3.02h.05a1.5 1.5 0 0 1-1.48.81ZM10.37 10.6A16 16 0 0 1 12 6.7l.2 1.33a9 9 0 0 1-1.4 3.7l-.44-1.1Zm12.27.07c0-1.39-2.21-5.24-2.46-5.68l-.7-1.22l-1.01 6.54l-.47.7a7 7 0 0 0-2-.32a7 7 0 0 0-1.96.33l-.47-.7l-.35-2.3l-.66-4.25L11.83 5c-.25.43-2.47 4.29-2.47 5.69v.1l1.01 2.49c-.16 1.37-.47 4.34-.22 4.92a10 10 0 0 0 1.23 1.72l-.67 5.75l.92.6l.5-4.2a6 6 0 0 0 .3 1.24a2.2 2.2 0 0 0 1.07 1.18a2.3 2.3 0 0 0 2.53 1.97a2.3 2.3 0 0 0 2.5-2a2.2 2.2 0 0 0 1.05-1.15a6 6 0 0 0 .3-1.3l.53 4.22l.9-.62l-.65-5.7a10 10 0 0 0 1.22-1.7c.24-.6-.1-3.57-.24-4.94l1-2.5zm-5.47 10.45h-2.3a3 3 0 0 0-.32.67c0 .48 1.42 1.25 1.42 1.25s1.5-.8 1.5-1.25a2 2 0 0 0-.3-.67");
}

.zdfgm4byx {
  fill: var(--svg-color--c49a7e, #c49a7e);
}
</style><path class="jfgdgn__y"/><path class="nvakqkmpa"/><path class="i2lgf6b-v"/><path class="goq1z-blx"/><path class="mnwpixble"/><path class="c5vmb3xuh"/><path class="epl5mibdg"/><path class="a-8pp_bci"/><path class="mblzfcb6y"/><use href="#SVGbNhAccDx" transform="matrix(-1 0 0 1 32.02 0)" class="zdfgm4byx"/><g class="xjaebbjrm"><path id="SVGbNhAccDx" class="hnsvb0bbg"/></g><use href="#SVGutFTueAR" transform="matrix(-1 0 0 1 32.04 0)" class="e7icxwvih"/><g class="sla_o_bvb"><path id="SVGutFTueAR" class="cfdwgtb-f"/></g><g id="SVGvTpwPdYY"><path class="g3gjwwbaa"/><path class="fkojapftb"/><path class="cd60myzla"/></g><use x="4.75" href="#SVGvTpwPdYY"/><g class="zdfgm4byx"><path id="SVGCjHoHepr" class="o_orjcb6s"/></g><use href="#SVGCjHoHepr" transform="matrix(-1 0 0 1 32.02 0)" class="xjaebbjrm"/><path class="e9ekxkblq"/><path class="z__rsqb-b"/><g class="zdfgm4byx"><path id="SVGXYUDMbZh" class="u5b2swckg"/></g><use href="#SVGXYUDMbZh" transform="matrix(-1 0 0 1 32.02 0)" class="xjaebbjrm"/>`,
		"fallback": "vscode-icons:file-type-snyk",
	});
}

export default Component;
