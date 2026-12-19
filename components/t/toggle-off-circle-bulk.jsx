import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s4c9j4k4g.css';
import '../../css/u/uc4czw1ll.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s4c9j4k4g"/><path class="uc4czw1ll"/></g>`,
		"fallback": "fmicon:toggle-off-circle-bulk",
	});
}

export default Component;
