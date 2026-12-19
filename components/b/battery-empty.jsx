import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/ngl5y4-oh.css';
import '../../css/v/varj5fbwe.css';
import '../../css/b/b24i7-fzg.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/k/k50witevk.css';
import '../../css/q/q9_m3jb2i.css';
import '../../css/l/l07gnfuxz.css';
import '../../css/r/r7j9bcbay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGwZc5pckR" x1="0" x2="0" y1="0" y2="1"><stop class="ngl5y4-oh"/><stop offset="1" class="varj5fbwe"/></linearGradient><linearGradient id="SVGTxkKwctx" x1="0" x2="0" y1="0" y2="1"><stop class="varj5fbwe"/><stop offset="1" class="b24i7-fzg"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGyjoJVffN"><use href="#SVG0ZI2ocaS"/></clipPath><clipPath id="SVGKXAcGdsI"><use href="#SVGiYybWdkh"/></clipPath><path id="SVG0ZI2ocaS" class="k50witevk"/><path id="SVGiYybWdkh" class="q9_m3jb2i"/></defs><g class="fmi-body"><use href="#SVG0ZI2ocaS" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGwZc5pckR)" href="#SVG0ZI2ocaS"/><g clip-path="url(#SVGyjoJVffN)"><use stroke="url(#SVGVEkIfdet)" href="#SVG0ZI2ocaS" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGiYybWdkh" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGTxkKwctx)" href="#SVGiYybWdkh"/><g clip-path="url(#SVGKXAcGdsI)"><use stroke="url(#SVGVEkIfdet)" href="#SVGiYybWdkh" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:battery-empty",
	});
}

export default Component;
