import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l0f-yybis.css';
import '../../css/u/u58rvbd4l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="l0f-yybis"/><path class="u58rvbd4l"/></g>`,
		"fallback": "fmicon:quote-down-bold",
	});
}

export default Component;
