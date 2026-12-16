import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/e/ex6worbne.css';
import '../../css/n/n4a76wuvo.css';
import '../../css/g/gnxe61byc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGmXEWKOUd" x1="9" x2="15" y1="2.01" y2="22.74" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGmXEWKOUd)" class="ex6worbne"/><path class="n4a76wuvo wm-a"/><path class="gnxe61byc wm-shine"/></g>`,
		"fallback": "withicons-utsav:calendar-cog",
	});
}

export default Component;
