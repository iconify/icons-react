import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e85mg4bvp.css';
import '../../css/c/c5n4sdbal.css';
import '../../css/m/mf93u0w6a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e85mg4bvp wm-k"/><path class="c5n4sdbal"/><path class="mf93u0w6a wm-a"/></g>`,
		"fallback": "withicons:pandal",
	});
}

export default Component;
