import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/v/vza3-1b8z.css';
import '../../css/k/kuirpbcjc.css';
import '../../css/r/r1dygqp3g.css';
import '../../css/j/j5fg5fbco.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="vza3-1b8z wm-shadow"/><path class="kuirpbcjc"/><path class="r1dygqp3g"/><path class="j5fg5fbco"/></g>`,
		"fallback": "withicons-retro:lamp-ceiling",
	});
}

export default Component;
