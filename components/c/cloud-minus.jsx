import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rxu3h85bh.css';
import '../../css/i/i0wn71bkn.css';
import '../../css/x/x2bl8tbmi.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/u/ubkgqvcuv.css';
import '../../css/e/ez2yud_9c.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG10eageIY" x1="0" x2="0" y1="0" y2="1"><stop class="rxu3h85bh"/><stop offset="1" class="i0wn71bkn"/></linearGradient><linearGradient id="SVGoxPNudSk" x1="0" x2="0" y1="0" y2="1"><stop class="i0wn71bkn"/><stop offset="1" class="x2bl8tbmi"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGeWDioehj"><use href="#SVGkqnSKcaG"/></clipPath><clipPath id="SVGWMWqye9E"><use href="#SVGOyLl8jWm"/></clipPath><path id="SVGkqnSKcaG" class="ubkgqvcuv"/><path id="SVGOyLl8jWm" class="ez2yud_9c"/></defs><g class="fmi-body"><use href="#SVGkqnSKcaG" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVG10eageIY)" href="#SVGkqnSKcaG"/><g clip-path="url(#SVGeWDioehj)"><use stroke="url(#SVGVEkIfdet)" href="#SVGkqnSKcaG" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGOyLl8jWm" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVGoxPNudSk)" href="#SVGOyLl8jWm"/><g clip-path="url(#SVGWMWqye9E)"><use stroke="url(#SVGVEkIfdet)" href="#SVGOyLl8jWm" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:cloud-minus",
	});
}

export default Component;
