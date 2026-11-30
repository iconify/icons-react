import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/audkxyycj.css';
import '../../css/m/mkdhgjzem.css';
import '../../css/o/oj9x4eb5z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="audkxyycj"/><path class="mkdhgjzem"/><path class="oj9x4eb5z"/></g>`,
		"fallback": "kineticons:arrow-down-line",
	});
}

export default Component;
