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
		"content": `<style>.a0mxynxmd {
  d: path("M16.24 24.42h3.45v1h-3.45z");
}

.a8gx9ekwc {
  d: path("M17.65 27.86h3.45v1h-3.45z");
}

.aknx22b2l {
  d: path("M16.24 29.02h3.45v1h-3.45z");
}

.d1zkx9ewo {
  d: path("M16.24 8.32h3.45v1h-3.45z");
}

.fc55ce6qa {
  d: path("M16.24 17.52h3.45v1h-3.45z");
}

.gdfaqqb5y {
  d: path("M17.65 18.66h3.45v1h-3.45z");
}

.h36-ys14c {
  d: path("M17.65 25.56h3.45v1h-3.45z");
}

.hjlbb8zbn {
  d: path("M17.65 14.06h3.45v1h-3.45z");
}

.jey-amo7v {
  d: path("M18.1 3.8h1.24v3.06H18.1z");
}

.m-jfj3buj {
  d: path("M16.24 22.12h3.45v1h-3.45z");
}

.n8d4jvsvs {
  d: path("M16.24 12.92h3.45v1h-3.45z");
}

.nbg31vb5l {
  stop-color: var(--svg-color--4d4d4d, #4d4d4d);
}

.nkvdj843c {
  d: path("M17.65 16.36h3.45v1h-3.45z");
}

.nmqy8nb_e {
  d: path("M17.65 9.46h3.45v1h-3.45z");
}

.oivrphbei {
  d: path("M20.1 5.91a.55.55 0 0 0-.55-.53v.56h.08l.21 2.51H17.6l.21-2.51h.1v-.56h-.05a.55.55 0 0 0-.55.53L17 16.48a.5.5 0 0 0 .51.53h2.44a.5.5 0 0 0 .5-.53Zm-1.38 10.5a1.17 1.17 0 1 1 1.17-1.17a1.17 1.17 0 0 1-1.17 1.17");
}

.pfgxpk05i {
  d: path("M17.65 23.26h3.45v1h-3.45z");
}

.pz742_tmd {
  d: path("M17.65 7.16h3.45v1h-3.45z");
}

.qk2e8zb3c {
  d: path("M16.24 19.82h3.45v1h-3.45z");
}

.t2k3sybpu {
  fill: var(--svg-color--c09553, #c09553);
  d: path("M27.67 27.67V17.33L23 15V2H4.33v28h23.34Zm-4.67 0v-9.11l2.33 1.22v7.89Z");
}

.tzzhqhb9l {
  d: path("M16.24 26.72h3.45v1h-3.45z");
}

.v49xcvb7t {
  d: path("M17.65 20.96h3.45v1h-3.45z");
}

.vc--wpv5i {
  stop-color: var(--svg-color--fff, #fff);
}

.wqf9y-bdf {
  d: path("M17.65 11.76h3.45v1h-3.45z");
}

.x_5jbrjsj {
  d: path("M21.4 4.56a2.55 2.55 0 0 0-2.55-2.55h-.28a2.55 2.55 0 0 0-2.43 3.3a8 8 0 0 1 .26 2.57a1.8 1.8 0 0 0 .64 1.27l.11-3.44a.6.6 0 0 1 .6-.55h.14V3.59h1.65v1.57h.1a.6.6 0 0 1 .6.55l.12 3.46a1.8 1.8 0 0 0 .67-1.3v-.15a8 8 0 0 1 .24-2.36a3 3 0 0 0 .13-.8");
}

.yqduocb8v {
  d: path("M16.24 15.22h3.45v1h-3.45z");
}

.z_1q29kqx {
  d: path("M16.24 10.62h3.45v1h-3.45z");
}
</style><g transform="translate(0 .15)scale(.98886)"><defs><linearGradient id="SVG8uERrbMd" x1="17.65" x2="21.1" y1="26.06" y2="26.06" gradientUnits="userSpaceOnUse"><stop offset="0" class="nbg31vb5l"/><stop offset=".5" class="vc--wpv5i"/><stop offset="1" class="nbg31vb5l"/></linearGradient><linearGradient id="SVGwSWcbcSt" x1="17.65" x2="21.1" y1="23.76" y2="23.76" href="#SVG8uERrbMd"/><linearGradient id="SVGFNac9cHR" x1="17.65" x2="21.1" y1="21.46" y2="21.46" href="#SVG8uERrbMd"/><linearGradient id="SVGAROTBdoM" x1="17.65" x2="21.1" y1="19.16" y2="19.16" href="#SVG8uERrbMd"/><linearGradient id="SVGFdHs9clh" x1="17.65" x2="21.1" y1="16.86" y2="16.86" href="#SVG8uERrbMd"/><linearGradient id="SVGo3GDJd5y" x1="17.65" x2="21.1" y1="14.56" y2="14.56" href="#SVG8uERrbMd"/><linearGradient id="SVGlplXnb1S" x1="17.65" x2="21.1" y1="12.26" y2="12.26" href="#SVG8uERrbMd"/><linearGradient id="SVGdNVSHL1K" x1="17.65" x2="21.1" y1="9.96" y2="9.96" href="#SVG8uERrbMd"/><linearGradient id="SVGXOz0xHqR" x1="17.65" x2="21.1" y1="7.66" y2="7.66" href="#SVG8uERrbMd"/><linearGradient id="SVGwG4HdcpP" x1="16.24" x2="19.69" y1="27.22" y2="27.22" href="#SVG8uERrbMd"/><linearGradient id="SVG1zla0bUK" x1="16.24" x2="19.69" y1="24.92" y2="24.92" href="#SVG8uERrbMd"/><linearGradient id="SVG1Hf5obCA" x1="16.24" x2="19.69" y1="22.62" y2="22.62" href="#SVG8uERrbMd"/><linearGradient id="SVG2qrvab2a" x1="16.24" x2="19.69" y1="20.32" y2="20.32" href="#SVG8uERrbMd"/><linearGradient id="SVGeacCbb8Q" x1="16.24" x2="19.69" y1="18.02" y2="18.02" href="#SVG8uERrbMd"/><linearGradient id="SVG4kMA7bIY" x1="17.65" x2="21.1" y1="28.36" y2="28.36" href="#SVG8uERrbMd"/><linearGradient id="SVG3c8N3dnl" x1="16.24" x2="19.69" y1="15.72" y2="15.72" href="#SVG8uERrbMd"/><linearGradient id="SVGs9uAIbli" x1="16.24" x2="19.69" y1="13.42" y2="13.42" href="#SVG8uERrbMd"/><linearGradient id="SVGmoeaFbFJ" x1="16.24" x2="19.69" y1="11.12" y2="11.12" href="#SVG8uERrbMd"/><linearGradient id="SVGa2RDRdsq" x1="16.24" x2="19.69" y1="8.82" y2="8.82" href="#SVG8uERrbMd"/><linearGradient id="SVGl4UsBbec" x1="16.24" x2="19.69" y1="29.51" y2="29.51" href="#SVG8uERrbMd"/><linearGradient id="SVG9lSsyd3u" x1="16.98" x2="20.45" y1="11.2" y2="11.2" href="#SVG8uERrbMd"/><linearGradient id="SVG6jD7xcOl" x1="18.1" x2="19.34" y1="5.33" y2="5.33" href="#SVG8uERrbMd"/><linearGradient id="SVGo7HDrd4K" x1="16.03" x2="21.4" y1="5.59" y2="5.59" href="#SVG8uERrbMd"/></defs><path class="t2k3sybpu"/><path fill="url(#SVG8uERrbMd)" class="h36-ys14c"/><path fill="url(#SVGwSWcbcSt)" class="pfgxpk05i"/><path fill="url(#SVGFNac9cHR)" class="v49xcvb7t"/><path fill="url(#SVGAROTBdoM)" class="gdfaqqb5y"/><path fill="url(#SVGFdHs9clh)" class="nkvdj843c"/><path fill="url(#SVGo3GDJd5y)" class="hjlbb8zbn"/><path fill="url(#SVGlplXnb1S)" class="wqf9y-bdf"/><path fill="url(#SVGdNVSHL1K)" class="nmqy8nb_e"/><path fill="url(#SVGXOz0xHqR)" class="pz742_tmd"/><path fill="url(#SVGwG4HdcpP)" class="tzzhqhb9l"/><path fill="url(#SVG1zla0bUK)" class="a0mxynxmd"/><path fill="url(#SVG1Hf5obCA)" class="m-jfj3buj"/><path fill="url(#SVG2qrvab2a)" class="qk2e8zb3c"/><path fill="url(#SVGeacCbb8Q)" class="fc55ce6qa"/><path fill="url(#SVG4kMA7bIY)" class="a8gx9ekwc"/><path fill="url(#SVG3c8N3dnl)" class="yqduocb8v"/><path fill="url(#SVGs9uAIbli)" class="n8d4jvsvs"/><path fill="url(#SVGmoeaFbFJ)" class="z_1q29kqx"/><path fill="url(#SVGa2RDRdsq)" class="d1zkx9ewo"/><path fill="url(#SVGl4UsBbec)" class="aknx22b2l"/><path fill="url(#SVG9lSsyd3u)" class="oivrphbei"/><path fill="url(#SVG6jD7xcOl)" class="jey-amo7v"/><path fill="url(#SVGo7HDrd4K)" class="x_5jbrjsj"/></g>`,
		"fallback": "vscode-icons:file-type-zip",
	});
}

export default Component;
