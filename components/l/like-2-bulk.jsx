import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/eoxoi4fds.css';
import '../../css/n/nhnmdhb5z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="eoxoi4fds"/><path class="nhnmdhb5z"/></g>`,
		"fallback": "fmicon:like-2-bulk",
	});
}

export default Component;
