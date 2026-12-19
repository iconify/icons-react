import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tj4ahacev.css';
import '../../css/w/w4tp09bko.css';
import '../../css/q/q5uxk04qw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tj4ahacev"/><path class="w4tp09bko"/><path class="q5uxk04qw"/></g>`,
		"fallback": "fmicon:terminal-bulk",
	});
}

export default Component;
