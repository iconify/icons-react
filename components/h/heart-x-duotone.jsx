import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q1bhvobke.css';
import '../../css/u/u07rvsbsv.css';
import '../../css/p/p6gq6sb7s.css';
import '../../css/y/yy70ksbqu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="q1bhvobke"/><path class="u07rvsbsv"/><path class="p6gq6sb7s"/><path class="yy70ksbqu"/></g>`,
		"fallback": "kineticons:heart-x-duotone",
	});
}

export default Component;
