import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/tn240bczk.css';
import '../../css/q/q1guv6bud.css';
import '../../css/r/r0sutxx_a.css';
import '../../css/u/uy98x0xts.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="tn240bczk wm-shadow"/><path class="q1guv6bud wm-shadow"/><path class="r0sutxx_a"/><path class="uy98x0xts"/></g>`,
		"fallback": "withicons-brutal:switch-camera",
	});
}

export default Component;
