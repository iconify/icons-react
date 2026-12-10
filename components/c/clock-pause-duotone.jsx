import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/ylk6kgqix.css';
import '../../css/c/c4-1q0bch.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ylk6kgqix"/><path class="c4-1q0bch"/></g>`,
		"fallback": "pullo:clock-pause-duotone",
	});
}

export default Component;
