import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/x/xg7zqy9vk.css';
import '../../css/n/ndizcqi7b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="xg7zqy9vk"/><path class="ndizcqi7b"/></g>`,
		"fallback": "fmicon:calendar-circle-bulk",
	});
}

export default Component;
