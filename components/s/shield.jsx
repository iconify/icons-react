import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sjfotmbnl.css';
import '../../css/g/g9omvcb3j.css';
import '../../css/f/f50knybvr.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vswnzj-xc.css';
import '../../css/n/n8tefxu5x.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGVZhOSdZL" x1="0" x2="0" y1="0" y2="1"><stop class="sjfotmbnl"/><stop offset="1" class="g9omvcb3j"/></linearGradient><linearGradient id="SVGFtLvVTdk" x1="0" x2="0" y1="0" y2="1"><stop class="g9omvcb3j"/><stop offset="1" class="f50knybvr"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGd3iFUb6E"><use href="#SVGSfMndcKq"/></clipPath><clipPath id="SVGpBUXJb0O"><use href="#SVGJqeAJcel"/></clipPath><path id="SVGSfMndcKq" class="vswnzj-xc"/><path id="SVGJqeAJcel" class="n8tefxu5x"/></defs><g class="fmi-body"><use href="#SVGSfMndcKq" transform="translate(0 .9)" class="steu_wb-s"/><use fill="url(#SVGVZhOSdZL)" href="#SVGSfMndcKq"/><g clip-path="url(#SVGd3iFUb6E)"><use stroke="url(#SVGVEkIfdet)" href="#SVGSfMndcKq" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGJqeAJcel" transform="translate(0 .9)" class="steu_wb-s"/><use fill="url(#SVGFtLvVTdk)" href="#SVGJqeAJcel"/><g clip-path="url(#SVGpBUXJb0O)"><use stroke="url(#SVGVEkIfdet)" href="#SVGJqeAJcel" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:shield",
	});
}

export default Component;
