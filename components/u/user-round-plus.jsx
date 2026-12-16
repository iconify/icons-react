import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ol60j4fmr.css';
import '../../css/f/f86q_5yiw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ol60j4fmr"/><path class="f86q_5yiw wm-s"/></g>`,
		"fallback": "withicons:user-round-plus",
	});
}

export default Component;
