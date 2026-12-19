import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/ngl5y4-oh.css';
import '../../css/v/varj5fbwe.css';
import '../../css/b/b24i7-fzg.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/k/kq_3i6x2l.css';
import '../../css/z/zo-dflf9w.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGwZc5pckR" x1="0" x2="0" y1="0" y2="1"><stop class="ngl5y4-oh"/><stop offset="1" class="varj5fbwe"/></linearGradient><linearGradient id="SVGTxkKwctx" x1="0" x2="0" y1="0" y2="1"><stop class="varj5fbwe"/><stop offset="1" class="b24i7-fzg"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGHJg4Kznj"><use href="#SVG7bM6zeMv"/></clipPath><clipPath id="SVGgE8LxbNw"><use href="#SVGIPfr9R9q"/></clipPath><path id="SVG7bM6zeMv" class="kq_3i6x2l"/><path id="SVGIPfr9R9q" class="zo-dflf9w"/></defs><g class="fmi-body"><use href="#SVG7bM6zeMv" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGwZc5pckR)" href="#SVG7bM6zeMv"/><g clip-path="url(#SVGHJg4Kznj)"><use stroke="url(#SVGVEkIfdet)" href="#SVG7bM6zeMv" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGIPfr9R9q" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGTxkKwctx)" href="#SVGIPfr9R9q"/><g clip-path="url(#SVGgE8LxbNw)"><use stroke="url(#SVGVEkIfdet)" href="#SVGIPfr9R9q" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:folder-favorite",
	});
}

export default Component;
