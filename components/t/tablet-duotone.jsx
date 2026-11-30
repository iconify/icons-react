import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aehrlhbbr.css';
import '../../css/i/ivbxrlbpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="aehrlhbbr"/><path class="aehrlhbbr"/><path class="ivbxrlbpo"/></g>`,
		"fallback": "kineticons:tablet-duotone",
	});
}

export default Component;
