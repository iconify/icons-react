import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/ly3yw9o3y.css';
import '../../css/q/q93ao1b9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ly3yw9o3y"/><path class="q93ao1b9f"/></g>`,
		"fallback": "fmicon:sticker-bold",
	});
}

export default Component;
