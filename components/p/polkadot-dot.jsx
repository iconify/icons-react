import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/ngl5y4-oh.css';
import '../../css/v/varj5fbwe.css';
import '../../css/b/b24i7-fzg.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/e/es85b_b7a.css';
import '../../css/v/vsnlu_bvd.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGwZc5pckR" x1="0" x2="0" y1="0" y2="1"><stop class="ngl5y4-oh"/><stop offset="1" class="varj5fbwe"/></linearGradient><linearGradient id="SVGTxkKwctx" x1="0" x2="0" y1="0" y2="1"><stop class="varj5fbwe"/><stop offset="1" class="b24i7-fzg"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGjjamvcim"><use href="#SVGWXx6BUgh"/></clipPath><clipPath id="SVGMiy8ecPe"><use href="#SVGTF7uucna"/></clipPath><path id="SVGWXx6BUgh" class="es85b_b7a"/><path id="SVGTF7uucna" class="vsnlu_bvd"/></defs><g class="fmi-accent"><use href="#SVGWXx6BUgh" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGTxkKwctx)" href="#SVGWXx6BUgh"/><g clip-path="url(#SVGjjamvcim)"><use stroke="url(#SVGVEkIfdet)" href="#SVGWXx6BUgh" class="r7j9bcbay"/></g></g><g class="fmi-body"><use href="#SVGTF7uucna" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGwZc5pckR)" href="#SVGTF7uucna"/><g clip-path="url(#SVGMiy8ecPe)"><use stroke="url(#SVGVEkIfdet)" href="#SVGTF7uucna" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:polkadot-dot",
	});
}

export default Component;
