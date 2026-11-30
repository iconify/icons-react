import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n8j4qgbdl.css';
import '../../css/p/pim7erfmu.css';
import '../../css/d/dzglhgbpk.css';
import '../../css/u/uimfufecn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n8j4qgbdl"/><path class="n8j4qgbdl"/><path class="pim7erfmu"/><path class="dzglhgbpk"/><path class="uimfufecn"/></g>`,
		"fallback": "kineticons:badge-pound-sterling-duotone",
	});
}

export default Component;
