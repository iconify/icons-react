import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/x8b6dhbht.css';
import '../../css/d/dt4v8zb4s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="x8b6dhbht"/><path class="dt4v8zb4s"/></g>`,
		"fallback": "withicons-retro:scan-line",
	});
}

export default Component;
