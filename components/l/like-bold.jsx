import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u43tg6bwk.css';
import '../../css/n/nmj0l5b7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u43tg6bwk"/><path class="nmj0l5b7i"/></g>`,
		"fallback": "fmicon:like-bold",
	});
}

export default Component;
