import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rxu3h85bh.css';
import '../../css/i/i0wn71bkn.css';
import '../../css/x/x2bl8tbmi.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/s/sk4chvraw.css';
import '../../css/d/dkf4dabgu.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG10eageIY" x1="0" x2="0" y1="0" y2="1"><stop class="rxu3h85bh"/><stop offset="1" class="i0wn71bkn"/></linearGradient><linearGradient id="SVGoxPNudSk" x1="0" x2="0" y1="0" y2="1"><stop class="i0wn71bkn"/><stop offset="1" class="x2bl8tbmi"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGM7CUYI3p"><use href="#SVG483O7Gio"/></clipPath><clipPath id="SVGEE6ezeDY"><use href="#SVGG859Ec0D"/></clipPath><path id="SVG483O7Gio" class="sk4chvraw"/><path id="SVGG859Ec0D" class="dkf4dabgu"/></defs><g class="fmi-accent"><use href="#SVG483O7Gio" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVGoxPNudSk)" href="#SVG483O7Gio"/><g clip-path="url(#SVGM7CUYI3p)"><use stroke="url(#SVGVEkIfdet)" href="#SVG483O7Gio" class="r7j9bcbay"/></g></g><g class="fmi-body"><use href="#SVGG859Ec0D" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVG10eageIY)" href="#SVGG859Ec0D"/><g clip-path="url(#SVGEE6ezeDY)"><use stroke="url(#SVGVEkIfdet)" href="#SVGG859Ec0D" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:quote-down",
	});
}

export default Component;
