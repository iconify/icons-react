import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h_qbdmboj.css';
import '../../css/l/ly2tozxwq.css';
import '../../css/n/nlf-85b9t.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/f/fs5maibeq.css';
import '../../css/w/wb8zhpy2e.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGcUMj2YNN" x1="0" x2="0" y1="0" y2="1"><stop class="h_qbdmboj"/><stop offset="1" class="ly2tozxwq"/></linearGradient><linearGradient id="SVGiwqJDyFw" x1="0" x2="0" y1="0" y2="1"><stop class="ly2tozxwq"/><stop offset="1" class="nlf-85b9t"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGaQaWmsmX"><use href="#SVGbUshbbJM"/></clipPath><clipPath id="SVGbe7OheJB"><use href="#SVGpCdZVdor"/></clipPath><path id="SVGbUshbbJM" class="fs5maibeq"/><path id="SVGpCdZVdor" class="wb8zhpy2e"/></defs><g class="fmi-body"><use href="#SVGbUshbbJM" transform="translate(0 .9)" class="xh27rvihv"/><use fill="url(#SVGcUMj2YNN)" href="#SVGbUshbbJM"/><g clip-path="url(#SVGaQaWmsmX)"><use stroke="url(#SVGVEkIfdet)" href="#SVGbUshbbJM" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGpCdZVdor" transform="translate(0 .9)" class="xh27rvihv"/><use fill="url(#SVGiwqJDyFw)" href="#SVGpCdZVdor"/><g clip-path="url(#SVGbe7OheJB)"><use stroke="url(#SVGVEkIfdet)" href="#SVGpCdZVdor" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:courthouse",
	});
}

export default Component;
