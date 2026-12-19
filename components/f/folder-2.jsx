import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rxu3h85bh.css';
import '../../css/i/i0wn71bkn.css';
import '../../css/x/x2bl8tbmi.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/l/lgrsz6ayt.css';
import '../../css/c/ccf255bgl.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG10eageIY" x1="0" x2="0" y1="0" y2="1"><stop class="rxu3h85bh"/><stop offset="1" class="i0wn71bkn"/></linearGradient><linearGradient id="SVGoxPNudSk" x1="0" x2="0" y1="0" y2="1"><stop class="i0wn71bkn"/><stop offset="1" class="x2bl8tbmi"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGI4Lw5cGC"><use href="#SVGJ2YjcQtn"/></clipPath><clipPath id="SVGDzZSibOS"><use href="#SVGIGRCBepQ"/></clipPath><path id="SVGJ2YjcQtn" class="lgrsz6ayt"/><path id="SVGIGRCBepQ" class="ccf255bgl"/></defs><g class="fmi-body"><use href="#SVGJ2YjcQtn" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVG10eageIY)" href="#SVGJ2YjcQtn"/><g clip-path="url(#SVGI4Lw5cGC)"><use stroke="url(#SVGVEkIfdet)" href="#SVGJ2YjcQtn" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGIGRCBepQ" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVGoxPNudSk)" href="#SVGIGRCBepQ"/><g clip-path="url(#SVGDzZSibOS)"><use stroke="url(#SVGVEkIfdet)" href="#SVGIGRCBepQ" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:folder-2",
	});
}

export default Component;
