import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oewfm8b4m.css';
import '../../css/z/z-wj5t2su.css';
import '../../css/p/p_eh8_i0t.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/n/n9pwyf81j.css';
import '../../css/d/dio35_bes.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG17Ce0dXM" x1="0" x2="0" y1="0" y2="1"><stop class="oewfm8b4m"/><stop offset="1" class="z-wj5t2su"/></linearGradient><linearGradient id="SVGFEOrvbcZ" x1="0" x2="0" y1="0" y2="1"><stop class="z-wj5t2su"/><stop offset="1" class="p_eh8_i0t"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGSLtC1cSy"><use href="#SVG1fcLeckp"/></clipPath><clipPath id="SVGyDW68dvq"><use href="#SVGJeKBsctf"/></clipPath><path id="SVG1fcLeckp" class="n9pwyf81j"/><path id="SVGJeKBsctf" class="dio35_bes"/></defs><g class="fmi-body"><use href="#SVG1fcLeckp" transform="translate(0 .9)" class="yrmi7kb5u"/><use fill="url(#SVG17Ce0dXM)" href="#SVG1fcLeckp"/><g clip-path="url(#SVGSLtC1cSy)"><use stroke="url(#SVGVEkIfdet)" href="#SVG1fcLeckp" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGJeKBsctf" transform="translate(0 .9)" class="yrmi7kb5u"/><use fill="url(#SVGFEOrvbcZ)" href="#SVGJeKBsctf"/><g clip-path="url(#SVGyDW68dvq)"><use stroke="url(#SVGVEkIfdet)" href="#SVGJeKBsctf" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:woman",
	});
}

export default Component;
