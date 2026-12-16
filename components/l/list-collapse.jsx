import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/nkvqgsb4o.css';
import '../../css/c/cm6rzwbov.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="nkvqgsb4o"/><path class="cm6rzwbov"/></g>`,
		"fallback": "withicons-retro:list-collapse",
	});
}

export default Component;
