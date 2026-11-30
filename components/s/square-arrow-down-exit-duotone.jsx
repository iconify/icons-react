import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/so7639bqv.css';
import '../../css/q/qrf-xln3k.css';
import '../../css/o/o8uz3xbqw.css';
import '../../css/u/uado-acbr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="so7639bqv"/><path class="qrf-xln3k"/><path class="o8uz3xbqw"/><path class="uado-acbr"/></g>`,
		"fallback": "kineticons:square-arrow-down-exit-duotone",
	});
}

export default Component;
