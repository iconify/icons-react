import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aitm6ybsj.css';
import '../../css/f/f0bgmww7u.css';
import '../../css/x/xrjqkkijb.css';
import '../../css/l/l_5aqvbvo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="aitm6ybsj"/><path class="f0bgmww7u"/><path class="xrjqkkijb"/><path class="l_5aqvbvo"/></g>`,
		"fallback": "fmicon:ticket-outline",
	});
}

export default Component;
