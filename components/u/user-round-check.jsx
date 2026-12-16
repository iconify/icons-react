import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/s/so03vvhto.css';
import '../../css/i/ihxuxwbul.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="so03vvhto wm-k"/><path class="ihxuxwbul wm-s"/></g>`,
		"fallback": "withicons-bauhaus:user-round-check",
	});
}

export default Component;
