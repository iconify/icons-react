import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h_qbdmboj.css';
import '../../css/l/ly2tozxwq.css';
import '../../css/n/nlf-85b9t.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/k/kq_3i6x2l.css';
import '../../css/g/ga2wwnber.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGcUMj2YNN" x1="0" x2="0" y1="0" y2="1"><stop class="h_qbdmboj"/><stop offset="1" class="ly2tozxwq"/></linearGradient><linearGradient id="SVGiwqJDyFw" x1="0" x2="0" y1="0" y2="1"><stop class="ly2tozxwq"/><stop offset="1" class="nlf-85b9t"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGHJg4Kznj"><use href="#SVG7bM6zeMv"/></clipPath><clipPath id="SVGHIZMLCCl"><use href="#SVGtRv7sdsN"/></clipPath><path id="SVG7bM6zeMv" class="kq_3i6x2l"/><path id="SVGtRv7sdsN" class="ga2wwnber"/></defs><g class="fmi-body"><use href="#SVG7bM6zeMv" transform="translate(0 .9)" class="xh27rvihv"/><use fill="url(#SVGcUMj2YNN)" href="#SVG7bM6zeMv"/><g clip-path="url(#SVGHJg4Kznj)"><use stroke="url(#SVGVEkIfdet)" href="#SVG7bM6zeMv" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGtRv7sdsN" transform="translate(0 .9)" class="xh27rvihv"/><use fill="url(#SVGiwqJDyFw)" href="#SVGtRv7sdsN"/><g clip-path="url(#SVGHIZMLCCl)"><use stroke="url(#SVGVEkIfdet)" href="#SVGtRv7sdsN" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:folder-add",
	});
}

export default Component;
