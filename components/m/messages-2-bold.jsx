import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tx8afk9bk.css';
import '../../css/n/nr5lygx8b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tx8afk9bk"/><path class="nr5lygx8b"/></g>`,
		"fallback": "fmicon:messages-2-bold",
	});
}

export default Component;
