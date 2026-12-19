import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h_qbdmboj.css';
import '../../css/l/ly2tozxwq.css';
import '../../css/n/nlf-85b9t.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/t/tvndvmwzf.css';
import '../../css/w/wmfmbab_u.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGcUMj2YNN" x1="0" x2="0" y1="0" y2="1"><stop class="h_qbdmboj"/><stop offset="1" class="ly2tozxwq"/></linearGradient><linearGradient id="SVGiwqJDyFw" x1="0" x2="0" y1="0" y2="1"><stop class="ly2tozxwq"/><stop offset="1" class="nlf-85b9t"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGuhpAAw1y"><use href="#SVGo1hvCelS"/></clipPath><clipPath id="SVGHCxSIbez"><use href="#SVGQa68Rcbq"/></clipPath><path id="SVGo1hvCelS" class="tvndvmwzf"/><path id="SVGQa68Rcbq" class="wmfmbab_u"/></defs><g class="fmi-body"><use href="#SVGo1hvCelS" transform="translate(0 .9)" class="xh27rvihv"/><use fill="url(#SVGcUMj2YNN)" href="#SVGo1hvCelS"/><g clip-path="url(#SVGuhpAAw1y)"><use stroke="url(#SVGVEkIfdet)" href="#SVGo1hvCelS" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGQa68Rcbq" transform="translate(0 .9)" class="xh27rvihv"/><use fill="url(#SVGiwqJDyFw)" href="#SVGQa68Rcbq"/><g clip-path="url(#SVGHCxSIbez)"><use stroke="url(#SVGVEkIfdet)" href="#SVGQa68Rcbq" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:programming-arrow",
	});
}

export default Component;
