import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sjfotmbnl.css';
import '../../css/g/g9omvcb3j.css';
import '../../css/f/f50knybvr.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/k/k61ddubva.css';
import '../../css/b/byxl17b0q.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGVZhOSdZL" x1="0" x2="0" y1="0" y2="1"><stop class="sjfotmbnl"/><stop offset="1" class="g9omvcb3j"/></linearGradient><linearGradient id="SVGFtLvVTdk" x1="0" x2="0" y1="0" y2="1"><stop class="g9omvcb3j"/><stop offset="1" class="f50knybvr"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGqUxObebj"><use href="#SVGVLGAed3p"/></clipPath><clipPath id="SVGYosjsbqh"><use href="#SVGNzTDzEJE"/></clipPath><path id="SVGVLGAed3p" class="k61ddubva"/><path id="SVGNzTDzEJE" class="byxl17b0q"/></defs><g class="fmi-body"><use href="#SVGVLGAed3p" transform="translate(0 .9)" class="steu_wb-s"/><use fill="url(#SVGVZhOSdZL)" href="#SVGVLGAed3p"/><g clip-path="url(#SVGqUxObebj)"><use stroke="url(#SVGVEkIfdet)" href="#SVGVLGAed3p" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGNzTDzEJE" transform="translate(0 .9)" class="steu_wb-s"/><use fill="url(#SVGFtLvVTdk)" href="#SVGNzTDzEJE"/><g clip-path="url(#SVGYosjsbqh)"><use stroke="url(#SVGVEkIfdet)" href="#SVGNzTDzEJE" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:bag-happy",
	});
}

export default Component;
