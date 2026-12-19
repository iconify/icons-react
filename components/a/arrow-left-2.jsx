import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sjfotmbnl.css';
import '../../css/g/g9omvcb3j.css';
import '../../css/f/f50knybvr.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/w/w_s0mfbjv.css';
import '../../css/m/m1wlphh3g.css';
import '../../css/s/steu_wb-s.css';
import '../../css/r/r7j9bcbay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGVZhOSdZL" x1="0" x2="0" y1="0" y2="1"><stop class="sjfotmbnl"/><stop offset="1" class="g9omvcb3j"/></linearGradient><linearGradient id="SVGFtLvVTdk" x1="0" x2="0" y1="0" y2="1"><stop class="g9omvcb3j"/><stop offset="1" class="f50knybvr"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGy4hcUpBR"><use href="#SVGKRj5kblR"/></clipPath><clipPath id="SVGdXdosbPI"><use href="#SVGCjJAIymj"/></clipPath><path id="SVGKRj5kblR" class="w_s0mfbjv"/><path id="SVGCjJAIymj" class="m1wlphh3g"/></defs><g class="fmi-accent"><use href="#SVGKRj5kblR" transform="translate(0 .9)" class="steu_wb-s"/><use fill="url(#SVGFtLvVTdk)" href="#SVGKRj5kblR"/><g clip-path="url(#SVGy4hcUpBR)"><use stroke="url(#SVGVEkIfdet)" href="#SVGKRj5kblR" class="r7j9bcbay"/></g></g><g class="fmi-body"><use href="#SVGCjJAIymj" transform="translate(0 .9)" class="steu_wb-s"/><use fill="url(#SVGVZhOSdZL)" href="#SVGCjJAIymj"/><g clip-path="url(#SVGdXdosbPI)"><use stroke="url(#SVGVEkIfdet)" href="#SVGCjJAIymj" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:arrow-left-2",
	});
}

export default Component;
