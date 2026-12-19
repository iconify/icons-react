import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h_qbdmboj.css';
import '../../css/l/ly2tozxwq.css';
import '../../css/n/nlf-85b9t.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/f/fji7q0bid.css';
import '../../css/i/igyc6ebsr.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGcUMj2YNN" x1="0" x2="0" y1="0" y2="1"><stop class="h_qbdmboj"/><stop offset="1" class="ly2tozxwq"/></linearGradient><linearGradient id="SVGiwqJDyFw" x1="0" x2="0" y1="0" y2="1"><stop class="ly2tozxwq"/><stop offset="1" class="nlf-85b9t"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGsYhW1c7e"><use href="#SVGuDjMpdoc"/></clipPath><clipPath id="SVGn619gcvQ"><use href="#SVGPIfV1dhd"/></clipPath><path id="SVGuDjMpdoc" class="fji7q0bid"/><path id="SVGPIfV1dhd" class="igyc6ebsr"/></defs><g class="fmi-body"><use href="#SVGuDjMpdoc" transform="translate(0 .9)" class="xh27rvihv"/><use fill="url(#SVGcUMj2YNN)" href="#SVGuDjMpdoc"/><g clip-path="url(#SVGsYhW1c7e)"><use stroke="url(#SVGVEkIfdet)" href="#SVGuDjMpdoc" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGPIfV1dhd" transform="translate(0 .9)" class="xh27rvihv"/><use fill="url(#SVGiwqJDyFw)" href="#SVGPIfV1dhd"/><g clip-path="url(#SVGn619gcvQ)"><use stroke="url(#SVGVEkIfdet)" href="#SVGPIfV1dhd" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:heart-search",
	});
}

export default Component;
