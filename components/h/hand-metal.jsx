import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aj2yhsb4t.css';
import '../../css/l/lqzp59bpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="aj2yhsb4t wm-k"/><path class="lqzp59bpd wm-k"/></g>`,
		"fallback": "withicons:hand-metal",
	});
}

export default Component;
