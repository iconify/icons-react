import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j1smopbtb.css';
import '../../css/c/c3gk6ob4s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j1smopbtb"/><path class="c3gk6ob4s"/></g>`,
		"fallback": "fmicon:tag-cross-bulk",
	});
}

export default Component;
