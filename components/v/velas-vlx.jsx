import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oewfm8b4m.css';
import '../../css/z/z-wj5t2su.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/q/qrmtmtalq.css';
import '../../css/c/cpzw0zpaw.css';
import '../../css/y/yrmi7kb5u.css';
import '../../css/r/r7j9bcbay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG17Ce0dXM" x1="0" x2="0" y1="0" y2="1"><stop class="oewfm8b4m"/><stop offset="1" class="z-wj5t2su"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVG57CVobwL"><use href="#SVGeNiFueID"/></clipPath><clipPath id="SVGi4Dq8sCp"><use href="#SVGJ77F5ceB"/></clipPath><path id="SVGeNiFueID" class="qrmtmtalq"/><path id="SVGJ77F5ceB" class="cpzw0zpaw"/></defs><g class="fmi-body"><use href="#SVGeNiFueID" transform="translate(0 .9)" class="yrmi7kb5u"/><use fill="url(#SVG17Ce0dXM)" href="#SVGeNiFueID"/><g clip-path="url(#SVG57CVobwL)"><use stroke="url(#SVGVEkIfdet)" href="#SVGeNiFueID" class="r7j9bcbay"/></g></g><g class="fmi-body"><use href="#SVGJ77F5ceB" transform="translate(0 .9)" class="yrmi7kb5u"/><use fill="url(#SVG17Ce0dXM)" href="#SVGJ77F5ceB"/><g clip-path="url(#SVGi4Dq8sCp)"><use stroke="url(#SVGVEkIfdet)" href="#SVGJ77F5ceB" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:velas-vlx",
	});
}

export default Component;
