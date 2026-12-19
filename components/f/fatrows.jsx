import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/ngl5y4-oh.css';
import '../../css/v/varj5fbwe.css';
import '../../css/b/b24i7-fzg.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/o/o_jj_nb7h.css';
import '../../css/c/c21d7gbbn.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGwZc5pckR" x1="0" x2="0" y1="0" y2="1"><stop class="ngl5y4-oh"/><stop offset="1" class="varj5fbwe"/></linearGradient><linearGradient id="SVGTxkKwctx" x1="0" x2="0" y1="0" y2="1"><stop class="varj5fbwe"/><stop offset="1" class="b24i7-fzg"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGNcLXCcoL"><use href="#SVGpUvmicvn"/></clipPath><clipPath id="SVGjf6m3Q0f"><use href="#SVGNCf0eeVz"/></clipPath><path id="SVGpUvmicvn" class="o_jj_nb7h"/><path id="SVGNCf0eeVz" class="c21d7gbbn"/></defs><g class="fmi-accent"><use href="#SVGpUvmicvn" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGTxkKwctx)" href="#SVGpUvmicvn"/><g clip-path="url(#SVGNcLXCcoL)"><use stroke="url(#SVGVEkIfdet)" href="#SVGpUvmicvn" class="r7j9bcbay"/></g></g><g class="fmi-body"><use href="#SVGNCf0eeVz" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGwZc5pckR)" href="#SVGNCf0eeVz"/><g clip-path="url(#SVGjf6m3Q0f)"><use stroke="url(#SVGVEkIfdet)" href="#SVGNCf0eeVz" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:fatrows",
	});
}

export default Component;
