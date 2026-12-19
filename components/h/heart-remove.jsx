import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h_qbdmboj.css';
import '../../css/l/ly2tozxwq.css';
import '../../css/n/nlf-85b9t.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/s/s5j1iurxs.css';
import '../../css/b/bwrk4ickg.css';
import '../../css/x/xh27rvihv.css';
import '../../css/r/r7j9bcbay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGcUMj2YNN" x1="0" x2="0" y1="0" y2="1"><stop class="h_qbdmboj"/><stop offset="1" class="ly2tozxwq"/></linearGradient><linearGradient id="SVGiwqJDyFw" x1="0" x2="0" y1="0" y2="1"><stop class="ly2tozxwq"/><stop offset="1" class="nlf-85b9t"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGavS2adgi"><use href="#SVGy6XPndbN"/></clipPath><clipPath id="SVGyiShscHj"><use href="#SVGUilvDeBn"/></clipPath><path id="SVGy6XPndbN" class="s5j1iurxs"/><path id="SVGUilvDeBn" class="bwrk4ickg"/></defs><g class="fmi-body"><use href="#SVGy6XPndbN" transform="translate(0 .9)" class="xh27rvihv"/><use fill="url(#SVGcUMj2YNN)" href="#SVGy6XPndbN"/><g clip-path="url(#SVGavS2adgi)"><use stroke="url(#SVGVEkIfdet)" href="#SVGy6XPndbN" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGUilvDeBn" transform="translate(0 .9)" class="xh27rvihv"/><use fill="url(#SVGiwqJDyFw)" href="#SVGUilvDeBn"/><g clip-path="url(#SVGyiShscHj)"><use stroke="url(#SVGVEkIfdet)" href="#SVGUilvDeBn" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:heart-remove",
	});
}

export default Component;
