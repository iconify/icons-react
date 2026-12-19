import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oewfm8b4m.css';
import '../../css/z/z-wj5t2su.css';
import '../../css/p/p_eh8_i0t.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/k/km6f_oboj.css';
import '../../css/p/p27uyyb3d.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG17Ce0dXM" x1="0" x2="0" y1="0" y2="1"><stop class="oewfm8b4m"/><stop offset="1" class="z-wj5t2su"/></linearGradient><linearGradient id="SVGFEOrvbcZ" x1="0" x2="0" y1="0" y2="1"><stop class="z-wj5t2su"/><stop offset="1" class="p_eh8_i0t"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGy7hSEeWm"><use href="#SVG9wjtudaA"/></clipPath><clipPath id="SVGuExLudOt"><use href="#SVGUFjsed7g"/></clipPath><path id="SVG9wjtudaA" class="km6f_oboj"/><path id="SVGUFjsed7g" class="p27uyyb3d"/></defs><g class="fmi-body"><use href="#SVG9wjtudaA" transform="translate(0 .9)" class="yrmi7kb5u"/><use fill="url(#SVG17Ce0dXM)" href="#SVG9wjtudaA"/><g clip-path="url(#SVGy7hSEeWm)"><use stroke="url(#SVGVEkIfdet)" href="#SVG9wjtudaA" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGUFjsed7g" transform="translate(0 .9)" class="yrmi7kb5u"/><use fill="url(#SVGFEOrvbcZ)" href="#SVGUFjsed7g"/><g clip-path="url(#SVGuExLudOt)"><use stroke="url(#SVGVEkIfdet)" href="#SVGUFjsed7g" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:note-square",
	});
}

export default Component;
