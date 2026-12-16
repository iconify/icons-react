import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/v/vrxu75q8p.css';
import '../../css/u/uhtgnhbve.css';
import '../../css/j/j_yxg_eqj.css';
import '../../css/t/t0cqyxb6u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG5sU6TdYx" x1="9.01" x2="15.01" y1="4.01" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVG5sU6TdYx)" class="vrxu75q8p"/><path class="uhtgnhbve wm-a"/><path class="j_yxg_eqj wm-s"/><path class="t0cqyxb6u wm-shine"/></g>`,
		"fallback": "withicons-utsav:lighthouse",
	});
}

export default Component;
