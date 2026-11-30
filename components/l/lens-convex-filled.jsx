import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a4uw1mwsg.css';
import '../../css/f/f907f2j6q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="a4uw1mwsg"/><path class="f907f2j6q"/></g>`,
		"fallback": "kineticons:lens-convex-filled",
	});
}

export default Component;
