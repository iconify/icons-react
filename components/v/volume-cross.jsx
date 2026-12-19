import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rr3xuwjwo.css';
import '../../css/t/ti0dqbbmo.css';
import '../../css/l/lcqfbjbyj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="rr3xuwjwo"/><path class="ti0dqbbmo"/><path class="lcqfbjbyj"/></g>`,
		"fallback": "fmicon:volume-cross",
	});
}

export default Component;
