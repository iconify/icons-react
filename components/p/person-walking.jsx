import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/d/d5q2hqzyp.css';
import '../../css/w/w4bf8pbhl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="d5q2hqzyp"/><path class="w4bf8pbhl"/></g>`,
		"fallback": "withicons-retro:person-walking",
	});
}

export default Component;
