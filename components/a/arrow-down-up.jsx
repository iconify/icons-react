import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/m/mvy2nhbum.css';
import '../../css/o/o4q5mmugr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="mvy2nhbum"/><path class="o4q5mmugr"/></g>`,
		"fallback": "withicons-retro:arrow-down-up",
	});
}

export default Component;
