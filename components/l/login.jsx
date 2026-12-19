import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rxu3h85bh.css';
import '../../css/i/i0wn71bkn.css';
import '../../css/x/x2bl8tbmi.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/e/e691xjbmm.css';
import '../../css/x/x-6p0kb9v.css';
import '../../css/x/x739pfb2i.css';
import '../../css/r/r7j9bcbay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG10eageIY" x1="0" x2="0" y1="0" y2="1"><stop class="rxu3h85bh"/><stop offset="1" class="i0wn71bkn"/></linearGradient><linearGradient id="SVGoxPNudSk" x1="0" x2="0" y1="0" y2="1"><stop class="i0wn71bkn"/><stop offset="1" class="x2bl8tbmi"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGq65eQbXV"><use href="#SVGVRw6ge6F"/></clipPath><clipPath id="SVG0x4Onb1I"><use href="#SVGGjjGlcRA"/></clipPath><path id="SVGVRw6ge6F" class="e691xjbmm"/><path id="SVGGjjGlcRA" class="x-6p0kb9v"/></defs><g class="fmi-body"><use href="#SVGVRw6ge6F" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVG10eageIY)" href="#SVGVRw6ge6F"/><g clip-path="url(#SVGq65eQbXV)"><use stroke="url(#SVGVEkIfdet)" href="#SVGVRw6ge6F" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGGjjGlcRA" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVGoxPNudSk)" href="#SVGGjjGlcRA"/><g clip-path="url(#SVG0x4Onb1I)"><use stroke="url(#SVGVEkIfdet)" href="#SVGGjjGlcRA" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:login",
	});
}

export default Component;
