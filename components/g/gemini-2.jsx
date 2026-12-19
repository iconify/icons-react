import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rxu3h85bh.css';
import '../../css/i/i0wn71bkn.css';
import '../../css/x/x2bl8tbmi.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/d/d_ndofb-a.css';
import '../../css/e/eunvl0gnt.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG10eageIY" x1="0" x2="0" y1="0" y2="1"><stop class="rxu3h85bh"/><stop offset="1" class="i0wn71bkn"/></linearGradient><linearGradient id="SVGoxPNudSk" x1="0" x2="0" y1="0" y2="1"><stop class="i0wn71bkn"/><stop offset="1" class="x2bl8tbmi"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGHdYpocLE"><use href="#SVG81ozfeNZ"/></clipPath><clipPath id="SVGNVRrKMlu"><use href="#SVGB9fcmc2S"/></clipPath><path id="SVG81ozfeNZ" class="d_ndofb-a"/><path id="SVGB9fcmc2S" class="eunvl0gnt"/></defs><g class="fmi-accent"><use href="#SVG81ozfeNZ" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVGoxPNudSk)" href="#SVG81ozfeNZ"/><g clip-path="url(#SVGHdYpocLE)"><use stroke="url(#SVGVEkIfdet)" href="#SVG81ozfeNZ" class="r7j9bcbay"/></g></g><g class="fmi-body"><use href="#SVGB9fcmc2S" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVG10eageIY)" href="#SVGB9fcmc2S"/><g clip-path="url(#SVGNVRrKMlu)"><use stroke="url(#SVGVEkIfdet)" href="#SVGB9fcmc2S" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:gemini-2",
	});
}

export default Component;
