import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xuefgrbqu.css';
import '../../css/i/ijt2sfnip.css';
import '../../css/a/armlwsbhk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xuefgrbqu"/><path class="ijt2sfnip"/><path class="armlwsbhk"/></g>`,
		"fallback": "fmicon:volume-high-outline",
	});
}

export default Component;
