import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u1z6tpujh.css';
import '../../css/o/ox1i7cx-n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="u1z6tpujh"/><path class="ox1i7cx-n"/></g>`,
		"fallback": "kineticons:activity-duotone",
	});
}

export default Component;
