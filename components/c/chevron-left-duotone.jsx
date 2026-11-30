import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pen_y0blp.css';
import '../../css/v/vgnhymb6p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pen_y0blp"/><path class="vgnhymb6p"/></g>`,
		"fallback": "kineticons:chevron-left-duotone",
	});
}

export default Component;
