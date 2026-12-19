import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oewfm8b4m.css';
import '../../css/z/z-wj5t2su.css';
import '../../css/p/p_eh8_i0t.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/t/thjpcubvq.css';
import '../../css/l/lz7x-1b2u.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG17Ce0dXM" x1="0" x2="0" y1="0" y2="1"><stop class="oewfm8b4m"/><stop offset="1" class="z-wj5t2su"/></linearGradient><linearGradient id="SVGFEOrvbcZ" x1="0" x2="0" y1="0" y2="1"><stop class="z-wj5t2su"/><stop offset="1" class="p_eh8_i0t"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGyxRIVZ4T"><use href="#SVGuLt34bLj"/></clipPath><clipPath id="SVGRQ2DPdOL"><use href="#SVG3YYR3TBb"/></clipPath><path id="SVGuLt34bLj" class="thjpcubvq"/><path id="SVG3YYR3TBb" class="lz7x-1b2u"/></defs><g class="fmi-accent"><use href="#SVGuLt34bLj" transform="translate(0 .9)" class="yrmi7kb5u"/><use fill="url(#SVGFEOrvbcZ)" href="#SVGuLt34bLj"/><g clip-path="url(#SVGyxRIVZ4T)"><use stroke="url(#SVGVEkIfdet)" href="#SVGuLt34bLj" class="r7j9bcbay"/></g></g><g class="fmi-body"><use href="#SVG3YYR3TBb" transform="translate(0 .9)" class="yrmi7kb5u"/><use fill="url(#SVG17Ce0dXM)" href="#SVG3YYR3TBb"/><g clip-path="url(#SVGRQ2DPdOL)"><use stroke="url(#SVGVEkIfdet)" href="#SVG3YYR3TBb" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:shapes",
	});
}

export default Component;
