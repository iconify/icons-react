import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/bn8c8pbux.css';
import '../../css/o/ocq7-mblx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="bn8c8pbux"/><path class="ocq7-mblx"/></g>`,
		"fallback": "withicons-retro:trending-up-down",
	});
}

export default Component;
