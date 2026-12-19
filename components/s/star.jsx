import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/ngl5y4-oh.css';
import '../../css/v/varj5fbwe.css';
import '../../css/b/b24i7-fzg.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/e/euqfsv5qn.css';
import '../../css/s/s92eo4bhy.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGwZc5pckR" x1="0" x2="0" y1="0" y2="1"><stop class="ngl5y4-oh"/><stop offset="1" class="varj5fbwe"/></linearGradient><linearGradient id="SVGTxkKwctx" x1="0" x2="0" y1="0" y2="1"><stop class="varj5fbwe"/><stop offset="1" class="b24i7-fzg"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGHZoZOb4h"><use href="#SVG5Bkm2uyT"/></clipPath><clipPath id="SVGqnG0Tc0N"><use href="#SVG0x5dndoP"/></clipPath><path id="SVG5Bkm2uyT" class="euqfsv5qn"/><path id="SVG0x5dndoP" class="s92eo4bhy"/></defs><g class="fmi-body"><use href="#SVG5Bkm2uyT" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGwZc5pckR)" href="#SVG5Bkm2uyT"/><g clip-path="url(#SVGHZoZOb4h)"><use stroke="url(#SVGVEkIfdet)" href="#SVG5Bkm2uyT" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVG0x5dndoP" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGTxkKwctx)" href="#SVG0x5dndoP"/><g clip-path="url(#SVGqnG0Tc0N)"><use stroke="url(#SVGVEkIfdet)" href="#SVG0x5dndoP" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:star",
	});
}

export default Component;
