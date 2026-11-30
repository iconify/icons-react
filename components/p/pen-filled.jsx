import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rq0jioj_b.css';
import '../../css/f/f-c1j0pgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rq0jioj_b"/><path class="f-c1j0pgo"/></g>`,
		"fallback": "kineticons:pen-filled",
	});
}

export default Component;
