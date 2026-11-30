import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/t/ts706p9ql.css';
import '../../css/j/jsweps45s.css';
import '../../css/s/s2d3ko3ua.css';
import '../../css/u/uldj3g-1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="ts706p9ql"/><path class="jsweps45s"/><path class="s2d3ko3ua"/><path class="uldj3g-1s"/></g>`,
		"fallback": "kineticons:case-lower-duotone",
	});
}

export default Component;
