import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sjfotmbnl.css';
import '../../css/g/g9omvcb3j.css';
import '../../css/f/f50knybvr.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/w/woozvgxvp.css';
import '../../css/k/kq_3i6x2l.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGVZhOSdZL" x1="0" x2="0" y1="0" y2="1"><stop class="sjfotmbnl"/><stop offset="1" class="g9omvcb3j"/></linearGradient><linearGradient id="SVGFtLvVTdk" x1="0" x2="0" y1="0" y2="1"><stop class="g9omvcb3j"/><stop offset="1" class="f50knybvr"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVG94tv5cds"><use href="#SVGOkuMGcwY"/></clipPath><clipPath id="SVGHJg4Kznj"><use href="#SVG7bM6zeMv"/></clipPath><path id="SVGOkuMGcwY" class="woozvgxvp"/><path id="SVG7bM6zeMv" class="kq_3i6x2l"/></defs><g class="fmi-accent"><use href="#SVGOkuMGcwY" transform="translate(0 .9)" class="steu_wb-s"/><use fill="url(#SVGFtLvVTdk)" href="#SVGOkuMGcwY"/><g clip-path="url(#SVG94tv5cds)"><use stroke="url(#SVGVEkIfdet)" href="#SVGOkuMGcwY" class="r7j9bcbay"/></g></g><g class="fmi-body"><use href="#SVG7bM6zeMv" transform="translate(0 .9)" class="steu_wb-s"/><use fill="url(#SVGVZhOSdZL)" href="#SVG7bM6zeMv"/><g clip-path="url(#SVGHJg4Kznj)"><use stroke="url(#SVGVEkIfdet)" href="#SVG7bM6zeMv" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:folder",
	});
}

export default Component;
