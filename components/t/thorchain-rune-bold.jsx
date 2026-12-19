import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tsmctbczz.css';
import '../../css/h/h80cdyihp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tsmctbczz"/><path class="h80cdyihp"/></g>`,
		"fallback": "fmicon:thorchain-rune-bold",
	});
}

export default Component;
