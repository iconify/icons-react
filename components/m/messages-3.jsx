import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/ngl5y4-oh.css';
import '../../css/v/varj5fbwe.css';
import '../../css/b/b24i7-fzg.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/l/lzj7dtfbe.css';
import '../../css/h/hf9qw3bvj.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGwZc5pckR" x1="0" x2="0" y1="0" y2="1"><stop class="ngl5y4-oh"/><stop offset="1" class="varj5fbwe"/></linearGradient><linearGradient id="SVGTxkKwctx" x1="0" x2="0" y1="0" y2="1"><stop class="varj5fbwe"/><stop offset="1" class="b24i7-fzg"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGz164Gwir"><use href="#SVGRt4EJdHh"/></clipPath><clipPath id="SVGsLF0zspT"><use href="#SVGMS2h4bVm"/></clipPath><path id="SVGRt4EJdHh" class="lzj7dtfbe"/><path id="SVGMS2h4bVm" class="hf9qw3bvj"/></defs><g class="fmi-body"><use href="#SVGRt4EJdHh" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGwZc5pckR)" href="#SVGRt4EJdHh"/><g clip-path="url(#SVGz164Gwir)"><use stroke="url(#SVGVEkIfdet)" href="#SVGRt4EJdHh" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGMS2h4bVm" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGTxkKwctx)" href="#SVGMS2h4bVm"/><g clip-path="url(#SVGsLF0zspT)"><use stroke="url(#SVGVEkIfdet)" href="#SVGMS2h4bVm" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:messages-3",
	});
}

export default Component;
