import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qkacyrwvc.css';
import '../../css/x/x60frkw6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qkacyrwvc"/><path class="wm-a x60frkw6w"/></g>`,
		"fallback": "withicons:bluetooth-connected",
	});
}

export default Component;
