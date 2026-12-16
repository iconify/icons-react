import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sub92hb4k.css';
import '../../css/r/ry7l5732u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="sub92hb4k"/><path class="ry7l5732u"/></g>`,
		"fallback": "withicons:arrow-big-right-duo",
	});
}

export default Component;
