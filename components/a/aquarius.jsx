import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sjfotmbnl.css';
import '../../css/g/g9omvcb3j.css';
import '../../css/f/f50knybvr.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/x/x_ax1ybgf.css';
import '../../css/u/u3cfndb1w.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGVZhOSdZL" x1="0" x2="0" y1="0" y2="1"><stop class="sjfotmbnl"/><stop offset="1" class="g9omvcb3j"/></linearGradient><linearGradient id="SVGFtLvVTdk" x1="0" x2="0" y1="0" y2="1"><stop class="g9omvcb3j"/><stop offset="1" class="f50knybvr"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVG6QQ99bfA"><use href="#SVGX2LrOeqZ"/></clipPath><clipPath id="SVGuYwvFdfV"><use href="#SVG1q9kkqZN"/></clipPath><path id="SVGX2LrOeqZ" class="x_ax1ybgf"/><path id="SVG1q9kkqZN" class="u3cfndb1w"/></defs><g class="fmi-accent"><use href="#SVGX2LrOeqZ" transform="translate(0 .9)" class="steu_wb-s"/><use fill="url(#SVGFtLvVTdk)" href="#SVGX2LrOeqZ"/><g clip-path="url(#SVG6QQ99bfA)"><use stroke="url(#SVGVEkIfdet)" href="#SVGX2LrOeqZ" class="r7j9bcbay"/></g></g><g class="fmi-body"><use href="#SVG1q9kkqZN" transform="translate(0 .9)" class="steu_wb-s"/><use fill="url(#SVGVZhOSdZL)" href="#SVG1q9kkqZN"/><g clip-path="url(#SVGuYwvFdfV)"><use stroke="url(#SVGVEkIfdet)" href="#SVG1q9kkqZN" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:aquarius",
	});
}

export default Component;
