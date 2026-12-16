import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rooon1fjx.css';
import '../../css/i/iw6-xp_0l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rooon1fjx wm-k"/><path class="iw6-xp_0l wm-s"/></g>`,
		"fallback": "withicons:mistletoe-solid",
	});
}

export default Component;
