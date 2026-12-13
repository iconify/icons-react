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
		"content": `<style>.agxwwcicp {
  fill: var(--svg-color--00f7f1, #00f7f1);
  d: path("M0 0h62v46H0z");
}

.csyhd9bxi {
  rx: 3.7px;
  ry: 6.3px;
}

.gp9x6acdc {
  fill: var(--svg-color--fff, #fff);
  d: path("M44.92 7.56a2.26 2.26 0 0 0 2.26 2.26h8.6c.98 0 1.5 1.22.78 1.93L45.58 22.73c-.43.42-.67 1-.67 1.6v3.76c0 1.56 1.55 2.64 2.92 1.9a20 20 0 0 0 3.87-2.73a1.2 1.2 0 0 1 1.62.02l8 8a1.1 1.1 0 0 1-.01 1.59c-6.07 5.67-14.22 9.15-23.18 9.15S21 42.54 14.94 36.87a1.1 1.1 0 0 1 0-1.6l8-8a1.2 1.2 0 0 1 1.6 0a20 20 0 0 0 3.88 2.72c1.37.74 2.92-.34 2.92-1.9v-3.8c0-.56-.24-1.14-.66-1.56L19.69 11.75c-.7-.7-.2-1.93.8-1.93h8.6a2.26 2.26 0 0 0 2.25-2.26V1.9c0-.63.5-1.13 1.13-1.13h11.3c.63 0 1.14.5 1.14 1.13z");
}

.iuspg1yev {
  cx: 24px;
  cy: 18px;
  fill: var(--svg-color--0060ff, #0060ff);
  rx: 3.7px;
  ry: 12px;
}

.m64rlb-1n {
  fill: var(--svg-color--0060ff, #0060ff);
}

.p7rm73bbt {
  cx: 53.6px;
  cy: 15px;
  fill: var(--svg-color--00ff79, #00ff79);
  rx: 4px;
  ry: 12px;
}

.ruw6ntadh {
  fill: var(--svg-color--93fffc, #93fffc);
}

.sf9tcsa9v {
  rx: 4px;
  ry: 6px;
}

.t6fv66k_g {
  cx: 20px;
  cy: 45px;
  fill: var(--svg-color--0060ff, #0060ff);
  rx: 5px;
  ry: 21.5px;
}

.u8wdlwo_l {
  cx: 38px;
  cy: 47px;
  fill: var(--svg-color--93fffc, #93fffc);
  rx: 21.5px;
  ry: 5px;
}

.ulr1ogboj {
  cx: 38px;
  cy: 48.7px;
  fill: var(--svg-color--0060ff, #0060ff);
  rx: 21.5px;
  ry: 4.6px;
}

.v1gmw1efz {
  fill: var(--svg-color--08060e, #08060e);
  d: path("M3.72 6.8C.1 11.98.08 20 3.72 25.2h2.45c-3.64-5.2-3.62-13.22 0-18.4z");
}

.ynf-f2-7c {
  cx: 56px;
  cy: 45px;
  fill: var(--svg-color--00ff79, #00ff79);
  rx: 5px;
  ry: 21.5px;
}
</style><g transform="translate(1.09 1.09)scale(.932)"><mask id="SVGmvpC2bge"><path class="gp9x6acdc"/></mask><g mask="url(#SVGmvpC2bge)" transform="translate(1 6.8)scale(.393)"><path class="agxwwcicp"/><ellipse filter="url(#SVGDpLUfckU)" class="u8wdlwo_l"/><ellipse filter="url(#SVGDpLUfckU)" transform="rotate(68.3 56.18 44.78)" class="ynf-f2-7c"/><ellipse filter="url(#SVGDpLUfckU)" transform="rotate(-68.3 19.8 44.78)" class="t6fv66k_g"/><use x="46.5" y="30" filter="url(#SVGDpLUfckU)" href="#SVG3zRPUqTR" class="ruw6ntadh"/><use x="48.4" y="26" filter="url(#SVGDpLUfckU)" href="#SVG3zRPUqTR" class="m64rlb-1n"/><use x="48" y="7" filter="url(#SVGDpLUfckU)" href="#SVG3zRPUqTR" class="ruw6ntadh"/><use x="49" y="5.5" filter="url(#SVGDpLUfckU)" href="#SVG3zRPUqTR" class="m64rlb-1n"/><use x="30" y="30.4" filter="url(#SVGDpLUfckU)" href="#SVGVlhFKdvq" class="ruw6ntadh"/><use x="27.4" y="27" filter="url(#SVGDpLUfckU)" href="#SVGVlhFKdvq" class="m64rlb-1n"/><use x="27" y="7" filter="url(#SVGDpLUfckU)" href="#SVGVlhFKdvq" class="ruw6ntadh"/><use x="27" y="5" filter="url(#SVGDpLUfckU)" href="#SVGVlhFKdvq" class="m64rlb-1n"/><ellipse filter="url(#SVGDpLUfckU)" transform="rotate(-44.8 23.76 18.35)" class="iuspg1yev"/><ellipse filter="url(#SVGDpLUfckU)" transform="rotate(44.8 53.6 15.29)" class="p7rm73bbt"/><ellipse filter="url(#SVGDpLUfckU)" class="ulr1ogboj"/></g><path id="SVGId6DDbiM" class="v1gmw1efz"/><use href="#SVGId6DDbiM" transform="matrix(-1 0 0 1 32 0)"/><defs><ellipse id="SVG3zRPUqTR" transform="rotate(44.8)" class="sf9tcsa9v"/><ellipse id="SVGVlhFKdvq" transform="rotate(-44.8)" class="csyhd9bxi"/><filter id="SVGDpLUfckU" width="6" height="6" x="-3" y="-3"><feGaussianBlur stdDeviation="4.6"/></filter></defs></g>`,
		"fallback": "vscode-icons:file-type-light-oxc",
	});
}

export default Component;
