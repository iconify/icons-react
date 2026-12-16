import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/p/pj5p6u2le.css';
import '../../css/k/k5ns_-dqz.css';
import '../../css/t/t9uk8ibjz.css';
import '../../css/e/e04d50bnp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="pj5p6u2le wm-shadow"/><path class="k5ns_-dqz wm-shadow"/><path class="t9uk8ibjz"/><path class="e04d50bnp"/></g>`,
		"fallback": "withicons-brutal:shopping-basket",
	});
}

export default Component;
