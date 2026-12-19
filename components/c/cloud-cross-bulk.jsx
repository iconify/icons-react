import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u__lkqq0x.css';
import '../../css/k/kn4guwbgl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u__lkqq0x"/><path class="kn4guwbgl"/></g>`,
		"fallback": "fmicon:cloud-cross-bulk",
	});
}

export default Component;
