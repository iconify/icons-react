import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/ngl5y4-oh.css';
import '../../css/v/varj5fbwe.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/l/ld2371bzd.css';
import '../../css/l/l07gnfuxz.css';
import '../../css/r/r7j9bcbay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGwZc5pckR" x1="0" x2="0" y1="0" y2="1"><stop class="ngl5y4-oh"/><stop offset="1" class="varj5fbwe"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGsDjjvdxG"><use href="#SVGQiiBBbqK"/></clipPath><path id="SVGQiiBBbqK" class="ld2371bzd"/></defs><g class="fmi-body"><use href="#SVGQiiBBbqK" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGwZc5pckR)" href="#SVGQiiBBbqK"/><g clip-path="url(#SVGsDjjvdxG)"><use stroke="url(#SVGVEkIfdet)" href="#SVGQiiBBbqK" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:chainlink-link",
	});
}

export default Component;
