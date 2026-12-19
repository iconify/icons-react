import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h_qbdmboj.css';
import '../../css/l/ly2tozxwq.css';
import '../../css/n/nlf-85b9t.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/d/dl3ard_ew.css';
import '../../css/e/ezvsahj0r.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGcUMj2YNN" x1="0" x2="0" y1="0" y2="1"><stop class="h_qbdmboj"/><stop offset="1" class="ly2tozxwq"/></linearGradient><linearGradient id="SVGiwqJDyFw" x1="0" x2="0" y1="0" y2="1"><stop class="ly2tozxwq"/><stop offset="1" class="nlf-85b9t"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGMkk1yHzm"><use href="#SVGNciQLbcM"/></clipPath><clipPath id="SVGCJCDOdRS"><use href="#SVGwbCvodXm"/></clipPath><path id="SVGNciQLbcM" class="dl3ard_ew"/><path id="SVGwbCvodXm" class="ezvsahj0r"/></defs><g class="fmi-body"><use href="#SVGNciQLbcM" transform="translate(0 .9)" class="xh27rvihv"/><use fill="url(#SVGcUMj2YNN)" href="#SVGNciQLbcM"/><g clip-path="url(#SVGMkk1yHzm)"><use stroke="url(#SVGVEkIfdet)" href="#SVGNciQLbcM" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGwbCvodXm" transform="translate(0 .9)" class="xh27rvihv"/><use fill="url(#SVGiwqJDyFw)" href="#SVGwbCvodXm"/><g clip-path="url(#SVGCJCDOdRS)"><use stroke="url(#SVGVEkIfdet)" href="#SVGwbCvodXm" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:arrow-2",
	});
}

export default Component;
