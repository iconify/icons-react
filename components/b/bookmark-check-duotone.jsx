import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e1dc4kxno.css';
import '../../css/o/ouojyg6nt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e1dc4kxno"/><path class="e1dc4kxno"/><path class="ouojyg6nt"/></g>`,
		"fallback": "kineticons:bookmark-check-duotone",
	});
}

export default Component;
