import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/c/cyralxu1o.css';
import '../../css/w/wjf3i_fbr.css';
import '../../css/l/l0dj_lqyc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="cyralxu1o"/><path class="wjf3i_fbr"/><path class="l0dj_lqyc"/></g>`,
		"fallback": "biskit:award",
	});
}

export default Component;
