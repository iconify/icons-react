import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oewfm8b4m.css';
import '../../css/z/z-wj5t2su.css';
import '../../css/p/p_eh8_i0t.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/i/ixkpw5wnj.css';
import '../../css/r/rgod9ubiu.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG17Ce0dXM" x1="0" x2="0" y1="0" y2="1"><stop class="oewfm8b4m"/><stop offset="1" class="z-wj5t2su"/></linearGradient><linearGradient id="SVGFEOrvbcZ" x1="0" x2="0" y1="0" y2="1"><stop class="z-wj5t2su"/><stop offset="1" class="p_eh8_i0t"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGdpWp6dfd"><use href="#SVGs8wIIcNg"/></clipPath><clipPath id="SVGszTLbbXZ"><use href="#SVGjdIp7d9K"/></clipPath><path id="SVGs8wIIcNg" class="ixkpw5wnj"/><path id="SVGjdIp7d9K" class="rgod9ubiu"/></defs><g class="fmi-body"><use href="#SVGs8wIIcNg" transform="translate(0 .9)" class="yrmi7kb5u"/><use fill="url(#SVG17Ce0dXM)" href="#SVGs8wIIcNg"/><g clip-path="url(#SVGdpWp6dfd)"><use stroke="url(#SVGVEkIfdet)" href="#SVGs8wIIcNg" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGjdIp7d9K" transform="translate(0 .9)" class="yrmi7kb5u"/><use fill="url(#SVGFEOrvbcZ)" href="#SVGjdIp7d9K"/><g clip-path="url(#SVGszTLbbXZ)"><use stroke="url(#SVGVEkIfdet)" href="#SVGjdIp7d9K" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:security",
	});
}

export default Component;
