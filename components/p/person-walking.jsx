import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/h/hmdgfkj1l.css';
import '../../css/q/q0smejbzn.css';
import '../../css/o/oevibcblf.css';
import '../../css/t/tfdod44ao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGD38hj76F" x1="10.18" x2="16.18" y1="1.3" y2="22.29" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGD38hj76F)" class="hmdgfkj1l"/><path class="q0smejbzn wm-shine"/><path class="oevibcblf wm-k"/><path class="tfdod44ao wm-shine"/></g>`,
		"fallback": "withicons-utsav:person-walking",
	});
}

export default Component;
