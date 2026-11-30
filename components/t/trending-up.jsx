import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m-74qt9ow.css';
import '../../css/z/z_a_9ibpc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m-74qt9ow"/><path class="z_a_9ibpc"/></g>`,
		"fallback": "kineticons:trending-up",
	});
}

export default Component;
