import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h_qbdmboj.css';
import '../../css/l/ly2tozxwq.css';
import '../../css/n/nlf-85b9t.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/k/k7o4iebcn.css';
import '../../css/f/f8_ncznuc.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGcUMj2YNN" x1="0" x2="0" y1="0" y2="1"><stop class="h_qbdmboj"/><stop offset="1" class="ly2tozxwq"/></linearGradient><linearGradient id="SVGiwqJDyFw" x1="0" x2="0" y1="0" y2="1"><stop class="ly2tozxwq"/><stop offset="1" class="nlf-85b9t"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGgz5JQb9Q"><use href="#SVGZYQQ6cpX"/></clipPath><clipPath id="SVGRkgibbKL"><use href="#SVGaT2nueor"/></clipPath><path id="SVGZYQQ6cpX" class="k7o4iebcn"/><path id="SVGaT2nueor" class="f8_ncznuc"/></defs><g class="fmi-body"><use href="#SVGZYQQ6cpX" transform="translate(0 .9)" class="xh27rvihv"/><use fill="url(#SVGcUMj2YNN)" href="#SVGZYQQ6cpX"/><g clip-path="url(#SVGgz5JQb9Q)"><use stroke="url(#SVGVEkIfdet)" href="#SVGZYQQ6cpX" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGaT2nueor" transform="translate(0 .9)" class="xh27rvihv"/><use fill="url(#SVGiwqJDyFw)" href="#SVGaT2nueor"/><g clip-path="url(#SVGRkgibbKL)"><use stroke="url(#SVGVEkIfdet)" href="#SVGaT2nueor" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:rotate-left-grid",
	});
}

export default Component;
