import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a7qac6bxx.css';
import '../../css/c/c9298xbwj.css';
import '../../css/k/k5hn8hb0v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a7qac6bxx"/><path class="c9298xbwj"/><path class="k5hn8hb0v"/></g>`,
		"fallback": "fmicon:ghost-outline",
	});
}

export default Component;
