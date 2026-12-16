import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fp6g9-bkr.css';
import '../../css/f/fton-i3vd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fp6g9-bkr wm-a"/><path class="fton-i3vd wm-s"/></g>`,
		"fallback": "withicons:holi-splash",
	});
}

export default Component;
