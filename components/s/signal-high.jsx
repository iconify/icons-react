import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k_z3qnjgm.css';
import '../../css/t/tx6p2zbba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="k_z3qnjgm"/><path class="tx6p2zbba wm-a"/></g>`,
		"fallback": "withicons:signal-high",
	});
}

export default Component;
