import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qu-3gvbop.css';
import '../../css/p/p0vj2u-ky.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qu-3gvbop"/><path class="p0vj2u-ky"/></g>`,
		"fallback": "fmicon:sticker-bulk",
	});
}

export default Component;
