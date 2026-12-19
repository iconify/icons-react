import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yi6yip8-m.css';
import '../../css/y/yt70zc7ng.css';
import '../../css/f/fzuq9rbnr.css';
import '../../css/h/hspdd90sk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yi6yip8-m"/><path class="yt70zc7ng"/><path class="fzuq9rbnr"/><path class="hspdd90sk"/></g>`,
		"fallback": "fmicon:book-2-outline",
	});
}

export default Component;
