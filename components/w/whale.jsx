import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v2dfzwbba.css';
import '../../css/h/hj_f73t7q.css';
import '../../css/c/ctqfphdch.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="v2dfzwbba wm-k"/><path class="hj_f73t7q wm-k"/><path class="ctqfphdch wm-s"/></g>`,
		"fallback": "withicons:whale",
	});
}

export default Component;
