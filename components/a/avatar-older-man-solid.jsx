import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k7jeop1wg.css';
import '../../css/o/oovi30btw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k7jeop1wg wm-k"/><path class="oovi30btw wm-k"/></g>`,
		"fallback": "withicons:avatar-older-man-solid",
	});
}

export default Component;
