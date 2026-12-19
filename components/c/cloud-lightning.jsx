import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oewfm8b4m.css';
import '../../css/z/z-wj5t2su.css';
import '../../css/p/p_eh8_i0t.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/u/ubkgqvcuv.css';
import '../../css/s/s6k62ccqw.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG17Ce0dXM" x1="0" x2="0" y1="0" y2="1"><stop class="oewfm8b4m"/><stop offset="1" class="z-wj5t2su"/></linearGradient><linearGradient id="SVGFEOrvbcZ" x1="0" x2="0" y1="0" y2="1"><stop class="z-wj5t2su"/><stop offset="1" class="p_eh8_i0t"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGeWDioehj"><use href="#SVGkqnSKcaG"/></clipPath><clipPath id="SVG44M0JdTa"><use href="#SVGayI5adFI"/></clipPath><path id="SVGkqnSKcaG" class="ubkgqvcuv"/><path id="SVGayI5adFI" class="s6k62ccqw"/></defs><g class="fmi-body"><use href="#SVGkqnSKcaG" transform="translate(0 .9)" class="yrmi7kb5u"/><use fill="url(#SVG17Ce0dXM)" href="#SVGkqnSKcaG"/><g clip-path="url(#SVGeWDioehj)"><use stroke="url(#SVGVEkIfdet)" href="#SVGkqnSKcaG" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGayI5adFI" transform="translate(0 .9)" class="yrmi7kb5u"/><use fill="url(#SVGFEOrvbcZ)" href="#SVGayI5adFI"/><g clip-path="url(#SVG44M0JdTa)"><use stroke="url(#SVGVEkIfdet)" href="#SVGayI5adFI" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:cloud-lightning",
	});
}

export default Component;
