import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l8kp8o57j.css';
import '../../css/y/yl4mx3_wf.css';
import '../../css/r/rwo8d4bxk.css';
import '../../css/u/uup_vrbly.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l8kp8o57j"/><path class="yl4mx3_wf"/><path class="rwo8d4bxk"/><path class="uup_vrbly"/><path class="l8kp8o57j"/><path class="yl4mx3_wf"/><path class="rwo8d4bxk"/><path class="uup_vrbly"/></g>`,
		"fallback": "kineticons:layout-grid-circles-duotone",
	});
}

export default Component;
