import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yy4q3-bvs.css';
import '../../css/c/c9wfd5j8z.css';
import '../../css/v/vpale2boj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yy4q3-bvs"/><path class="c9wfd5j8z"/><path class="vpale2boj"/></g>`,
		"fallback": "fmicon:messages-bulk",
	});
}

export default Component;
