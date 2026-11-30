import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j0s_wybms.css';
import '../../css/j/jken4u-vt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j0s_wybms"/><path class="jken4u-vt"/></g>`,
		"fallback": "kineticons:hexagon-filled",
	});
}

export default Component;
