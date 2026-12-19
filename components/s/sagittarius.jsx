import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/ngl5y4-oh.css';
import '../../css/v/varj5fbwe.css';
import '../../css/b/b24i7-fzg.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/p/p581xac3a.css';
import '../../css/f/f30ojnbdp.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGwZc5pckR" x1="0" x2="0" y1="0" y2="1"><stop class="ngl5y4-oh"/><stop offset="1" class="varj5fbwe"/></linearGradient><linearGradient id="SVGTxkKwctx" x1="0" x2="0" y1="0" y2="1"><stop class="varj5fbwe"/><stop offset="1" class="b24i7-fzg"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGS3q4kbfn"><use href="#SVGZjPrKbjH"/></clipPath><clipPath id="SVGzQdWDb2R"><use href="#SVGmWSExesr"/></clipPath><path id="SVGZjPrKbjH" class="p581xac3a"/><path id="SVGmWSExesr" class="f30ojnbdp"/></defs><g class="fmi-accent"><use href="#SVGZjPrKbjH" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGTxkKwctx)" href="#SVGZjPrKbjH"/><g clip-path="url(#SVGS3q4kbfn)"><use stroke="url(#SVGVEkIfdet)" href="#SVGZjPrKbjH" class="r7j9bcbay"/></g></g><g class="fmi-body"><use href="#SVGmWSExesr" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGwZc5pckR)" href="#SVGmWSExesr"/><g clip-path="url(#SVGzQdWDb2R)"><use stroke="url(#SVGVEkIfdet)" href="#SVGmWSExesr" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:sagittarius",
	});
}

export default Component;
