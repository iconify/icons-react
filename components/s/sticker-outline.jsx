import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u1vzbbbbe.css';
import '../../css/c/c0al-obfz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u1vzbbbbe"/><path class="c0al-obfz"/></g>`,
		"fallback": "fmicon:sticker-outline",
	});
}

export default Component;
