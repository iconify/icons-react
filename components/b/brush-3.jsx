import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/ngl5y4-oh.css';
import '../../css/v/varj5fbwe.css';
import '../../css/b/b24i7-fzg.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/k/kdgjcxchc.css';
import '../../css/v/vs4qjhbvx.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGwZc5pckR" x1="0" x2="0" y1="0" y2="1"><stop class="ngl5y4-oh"/><stop offset="1" class="varj5fbwe"/></linearGradient><linearGradient id="SVGTxkKwctx" x1="0" x2="0" y1="0" y2="1"><stop class="varj5fbwe"/><stop offset="1" class="b24i7-fzg"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVG5rQJMbJI"><use href="#SVGGhzq9coS"/></clipPath><clipPath id="SVG2cjNihvd"><use href="#SVGZh5q4yRK"/></clipPath><path id="SVGGhzq9coS" class="kdgjcxchc"/><path id="SVGZh5q4yRK" class="vs4qjhbvx"/></defs><g class="fmi-accent"><use href="#SVGGhzq9coS" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGTxkKwctx)" href="#SVGGhzq9coS"/><g clip-path="url(#SVG5rQJMbJI)"><use stroke="url(#SVGVEkIfdet)" href="#SVGGhzq9coS" class="r7j9bcbay"/></g></g><g class="fmi-body"><use href="#SVGZh5q4yRK" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGwZc5pckR)" href="#SVGZh5q4yRK"/><g clip-path="url(#SVG2cjNihvd)"><use stroke="url(#SVGVEkIfdet)" href="#SVGZh5q4yRK" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:brush-3",
	});
}

export default Component;
