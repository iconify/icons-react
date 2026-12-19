import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/alzqxoyti.css';
import '../../css/p/psxcibbap.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="alzqxoyti"/><path class="psxcibbap"/></g>`,
		"fallback": "fmicon:like-dislike-bold",
	});
}

export default Component;
