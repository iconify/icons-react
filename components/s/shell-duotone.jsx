import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cg2zq8g6y.css';
import '../../css/e/ek7lespci.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cg2zq8g6y"/><path class="ek7lespci"/></g>`,
		"fallback": "kineticons:shell-duotone",
	});
}

export default Component;
