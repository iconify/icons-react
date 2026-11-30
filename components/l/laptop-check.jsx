import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cjsg0ab2y.css';
import '../../css/o/ouojyg6nt.css';
import '../../css/g/g5yevhbzo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cjsg0ab2y"/><path class="ouojyg6nt"/><path class="g5yevhbzo"/></g>`,
		"fallback": "kineticons:laptop-check",
	});
}

export default Component;
