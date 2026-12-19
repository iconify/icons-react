import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sjfotmbnl.css';
import '../../css/g/g9omvcb3j.css';
import '../../css/f/f50knybvr.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/f/fkaq_2b3s.css';
import '../../css/z/z0f5wub1w.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGVZhOSdZL" x1="0" x2="0" y1="0" y2="1"><stop class="sjfotmbnl"/><stop offset="1" class="g9omvcb3j"/></linearGradient><linearGradient id="SVGFtLvVTdk" x1="0" x2="0" y1="0" y2="1"><stop class="g9omvcb3j"/><stop offset="1" class="f50knybvr"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGCXZAIbWY"><use href="#SVGa4IWCc6w"/></clipPath><clipPath id="SVGqOOZTchi"><use href="#SVGShrPsM3e"/></clipPath><path id="SVGa4IWCc6w" class="fkaq_2b3s"/><path id="SVGShrPsM3e" class="z0f5wub1w"/></defs><g class="fmi-body"><use href="#SVGa4IWCc6w" transform="translate(0 .9)" class="steu_wb-s"/><use fill="url(#SVGVZhOSdZL)" href="#SVGa4IWCc6w"/><g clip-path="url(#SVGCXZAIbWY)"><use stroke="url(#SVGVEkIfdet)" href="#SVGa4IWCc6w" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGShrPsM3e" transform="translate(0 .9)" class="steu_wb-s"/><use fill="url(#SVGFtLvVTdk)" href="#SVGShrPsM3e"/><g clip-path="url(#SVGqOOZTchi)"><use stroke="url(#SVGVEkIfdet)" href="#SVGShrPsM3e" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:musicnote",
	});
}

export default Component;
