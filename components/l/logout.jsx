import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sjfotmbnl.css';
import '../../css/g/g9omvcb3j.css';
import '../../css/f/f50knybvr.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/m/m9o1q6bzg.css';
import '../../css/i/ikmuwdbfh.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGVZhOSdZL" x1="0" x2="0" y1="0" y2="1"><stop class="sjfotmbnl"/><stop offset="1" class="g9omvcb3j"/></linearGradient><linearGradient id="SVGFtLvVTdk" x1="0" x2="0" y1="0" y2="1"><stop class="g9omvcb3j"/><stop offset="1" class="f50knybvr"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGF5FyTcxN"><use href="#SVG8fDAVc7i"/></clipPath><clipPath id="SVGFKYmbboB"><use href="#SVG65dDfbbi"/></clipPath><path id="SVG8fDAVc7i" class="m9o1q6bzg"/><path id="SVG65dDfbbi" class="ikmuwdbfh"/></defs><g class="fmi-body"><use href="#SVG8fDAVc7i" transform="translate(0 .9)" class="steu_wb-s"/><use fill="url(#SVGVZhOSdZL)" href="#SVG8fDAVc7i"/><g clip-path="url(#SVGF5FyTcxN)"><use stroke="url(#SVGVEkIfdet)" href="#SVG8fDAVc7i" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVG65dDfbbi" transform="translate(0 .9)" class="steu_wb-s"/><use fill="url(#SVGFtLvVTdk)" href="#SVG65dDfbbi"/><g clip-path="url(#SVGFKYmbboB)"><use stroke="url(#SVGVEkIfdet)" href="#SVG65dDfbbi" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:logout",
	});
}

export default Component;
