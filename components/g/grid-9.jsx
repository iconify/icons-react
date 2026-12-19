import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rxu3h85bh.css';
import '../../css/i/i0wn71bkn.css';
import '../../css/x/x2bl8tbmi.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/r/r5wht8boq.css';
import '../../css/z/z1-1ytb1l.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG10eageIY" x1="0" x2="0" y1="0" y2="1"><stop class="rxu3h85bh"/><stop offset="1" class="i0wn71bkn"/></linearGradient><linearGradient id="SVGoxPNudSk" x1="0" x2="0" y1="0" y2="1"><stop class="i0wn71bkn"/><stop offset="1" class="x2bl8tbmi"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGpNni6b0S"><use href="#SVGbUPU5bIE"/></clipPath><clipPath id="SVGeDwlkOHa"><use href="#SVGEUwaZcFf"/></clipPath><path id="SVGbUPU5bIE" class="r5wht8boq"/><path id="SVGEUwaZcFf" class="z1-1ytb1l"/></defs><g class="fmi-body"><use href="#SVGbUPU5bIE" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVG10eageIY)" href="#SVGbUPU5bIE"/><g clip-path="url(#SVGpNni6b0S)"><use stroke="url(#SVGVEkIfdet)" href="#SVGbUPU5bIE" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGEUwaZcFf" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVGoxPNudSk)" href="#SVGEUwaZcFf"/><g clip-path="url(#SVGeDwlkOHa)"><use stroke="url(#SVGVEkIfdet)" href="#SVGEUwaZcFf" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:grid-9",
	});
}

export default Component;
