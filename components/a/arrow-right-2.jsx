import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rxu3h85bh.css';
import '../../css/i/i0wn71bkn.css';
import '../../css/x/x2bl8tbmi.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/b/bc-2s-7ww.css';
import '../../css/s/syk4kmbvp.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG10eageIY" x1="0" x2="0" y1="0" y2="1"><stop class="rxu3h85bh"/><stop offset="1" class="i0wn71bkn"/></linearGradient><linearGradient id="SVGoxPNudSk" x1="0" x2="0" y1="0" y2="1"><stop class="i0wn71bkn"/><stop offset="1" class="x2bl8tbmi"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGDNPoCaYT"><use href="#SVGZlCRub6y"/></clipPath><clipPath id="SVGi3vrZd9M"><use href="#SVGYHSIUdMN"/></clipPath><path id="SVGZlCRub6y" class="bc-2s-7ww"/><path id="SVGYHSIUdMN" class="syk4kmbvp"/></defs><g class="fmi-accent"><use href="#SVGZlCRub6y" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVGoxPNudSk)" href="#SVGZlCRub6y"/><g clip-path="url(#SVGDNPoCaYT)"><use stroke="url(#SVGVEkIfdet)" href="#SVGZlCRub6y" class="r7j9bcbay"/></g></g><g class="fmi-body"><use href="#SVGYHSIUdMN" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVG10eageIY)" href="#SVGYHSIUdMN"/><g clip-path="url(#SVGi3vrZd9M)"><use stroke="url(#SVGVEkIfdet)" href="#SVGYHSIUdMN" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:arrow-right-2",
	});
}

export default Component;
