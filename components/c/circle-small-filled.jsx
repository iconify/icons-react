import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/ckisu6j2d.css';
import '../../css/y/ypvkfgblx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ckisu6j2d"/><path class="ypvkfgblx"/></g>`,
		"fallback": "kineticons:circle-small-filled",
	});
}

export default Component;
