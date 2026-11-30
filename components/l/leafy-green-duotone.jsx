import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tq4d-5bsg.css';
import '../../css/a/a9dg4-bzk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tq4d-5bsg"/><path class="tq4d-5bsg"/><path class="a9dg4-bzk"/></g>`,
		"fallback": "kineticons:leafy-green-duotone",
	});
}

export default Component;
