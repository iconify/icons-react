import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h-z8tqb8d.css';
import '../../css/g/g-kmxqb-l.css';
import '../../css/i/i_o-jpbsy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="h-z8tqb8d"/><path class="g-kmxqb-l"/><path class="i_o-jpbsy"/></g>`,
		"fallback": "kineticons:map-pin-check",
	});
}

export default Component;
