import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fua_1ybal.css';
import '../../css/t/tx6p2zbba.css';
import '../../css/k/k_z3qnjgm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fua_1ybal"/><path class="tx6p2zbba wm-a"/><path class="k_z3qnjgm"/></g>`,
		"fallback": "withicons:signal-high-duo",
	});
}

export default Component;
