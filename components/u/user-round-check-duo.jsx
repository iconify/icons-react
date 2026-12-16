import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t7n_99bow.css';
import '../../css/f/f5cf9ixua.css';
import '../../css/o/ol60j4fmr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="t7n_99bow"/><path class="f5cf9ixua wm-s"/><path class="ol60j4fmr"/></g>`,
		"fallback": "withicons:user-round-check-duo",
	});
}

export default Component;
