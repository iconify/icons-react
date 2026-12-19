import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b-fohibsr.css';
import '../../css/q/qpg3l7bdr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="b-fohibsr"/><path class="qpg3l7bdr"/></g>`,
		"fallback": "fmicon:like-2-outline",
	});
}

export default Component;
