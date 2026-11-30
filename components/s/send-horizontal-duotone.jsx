import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/p8ld-6tsg.css';
import '../../css/l/lb9ahqb5z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="p8ld-6tsg"/><path class="p8ld-6tsg"/><path class="lb9ahqb5z"/></g>`,
		"fallback": "kineticons:send-horizontal-duotone",
	});
}

export default Component;
