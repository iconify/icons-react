import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/ngl5y4-oh.css';
import '../../css/v/varj5fbwe.css';
import '../../css/b/b24i7-fzg.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/o/odwh0_bvy.css';
import '../../css/a/a4jx56i4h.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGwZc5pckR" x1="0" x2="0" y1="0" y2="1"><stop class="ngl5y4-oh"/><stop offset="1" class="varj5fbwe"/></linearGradient><linearGradient id="SVGTxkKwctx" x1="0" x2="0" y1="0" y2="1"><stop class="varj5fbwe"/><stop offset="1" class="b24i7-fzg"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGXYYKaeXR"><use href="#SVGHYHaF7HL"/></clipPath><clipPath id="SVGlM8eStWF"><use href="#SVGwJZYabPT"/></clipPath><path id="SVGHYHaF7HL" class="odwh0_bvy"/><path id="SVGwJZYabPT" class="a4jx56i4h"/></defs><g class="fmi-body"><use href="#SVGHYHaF7HL" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGwZc5pckR)" href="#SVGHYHaF7HL"/><g clip-path="url(#SVGXYYKaeXR)"><use stroke="url(#SVGVEkIfdet)" href="#SVGHYHaF7HL" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGwJZYabPT" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGTxkKwctx)" href="#SVGwJZYabPT"/><g clip-path="url(#SVGlM8eStWF)"><use stroke="url(#SVGVEkIfdet)" href="#SVGwJZYabPT" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:logout-2",
	});
}

export default Component;
