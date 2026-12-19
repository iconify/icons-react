import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i4z060bjw.css';
import '../../css/a/a16x2_t8u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i4z060bjw"/><path class="a16x2_t8u"/></g>`,
		"fallback": "fmicon:forbidden-outline",
	});
}

export default Component;
