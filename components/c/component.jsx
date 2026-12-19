import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sjfotmbnl.css';
import '../../css/g/g9omvcb3j.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/f/f48r6gqvq.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGVZhOSdZL" x1="0" x2="0" y1="0" y2="1"><stop class="sjfotmbnl"/><stop offset="1" class="g9omvcb3j"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGqNcOJd2g"><use href="#SVGbEDzZc2M"/></clipPath><path id="SVGbEDzZc2M" class="f48r6gqvq"/></defs><g class="fmi-body"><use href="#SVGbEDzZc2M" transform="translate(0 .9)" class="steu_wb-s"/><use fill="url(#SVGVZhOSdZL)" href="#SVGbEDzZc2M"/><g clip-path="url(#SVGqNcOJd2g)"><use stroke="url(#SVGVEkIfdet)" href="#SVGbEDzZc2M" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:component",
	});
}

export default Component;
