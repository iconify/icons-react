import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oewfm8b4m.css';
import '../../css/z/z-wj5t2su.css';
import '../../css/p/p_eh8_i0t.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/v8_f5rsnl.css';
import '../../css/v/vfd1-slxa.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG17Ce0dXM" x1="0" x2="0" y1="0" y2="1"><stop class="oewfm8b4m"/><stop offset="1" class="z-wj5t2su"/></linearGradient><linearGradient id="SVGFEOrvbcZ" x1="0" x2="0" y1="0" y2="1"><stop class="z-wj5t2su"/><stop offset="1" class="p_eh8_i0t"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGSC16Kdqp"><use href="#SVGCma77bYV"/></clipPath><clipPath id="SVGCfAeJdtc"><use href="#SVGT7KGidmM"/></clipPath><path id="SVGCma77bYV" class="v8_f5rsnl"/><path id="SVGT7KGidmM" class="vfd1-slxa"/></defs><g class="fmi-body"><use href="#SVGCma77bYV" transform="translate(0 .9)" class="yrmi7kb5u"/><use fill="url(#SVG17Ce0dXM)" href="#SVGCma77bYV"/><g clip-path="url(#SVGSC16Kdqp)"><use stroke="url(#SVGVEkIfdet)" href="#SVGCma77bYV" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGT7KGidmM" transform="translate(0 .9)" class="yrmi7kb5u"/><use fill="url(#SVGFEOrvbcZ)" href="#SVGT7KGidmM"/><g clip-path="url(#SVGCfAeJdtc)"><use stroke="url(#SVGVEkIfdet)" href="#SVGT7KGidmM" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:lamp-on",
	});
}

export default Component;
