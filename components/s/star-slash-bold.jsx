import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ehko6zlkw.css';
import '../../css/y/yv2hw1b-i.css';
import '../../css/s/syvq9ibwu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ehko6zlkw"/><path class="yv2hw1b-i"/><path class="syvq9ibwu"/></g>`,
		"fallback": "fmicon:star-slash-bold",
	});
}

export default Component;
