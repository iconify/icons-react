import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/a/az1hpy9gr.css';
import '../../css/u/upb5-yb6k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="az1hpy9gr"/><path class="upb5-yb6k"/></g>`,
		"fallback": "kineticons:line-dot-top-vertical-duotone",
	});
}

export default Component;
