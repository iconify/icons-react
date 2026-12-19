import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mb29vyblx.css';
import '../../css/f/fjx6lyv3w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mb29vyblx"/><path class="fjx6lyv3w"/></g>`,
		"fallback": "fmicon:music-play-outline",
	});
}

export default Component;
