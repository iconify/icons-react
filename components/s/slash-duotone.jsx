import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/i15_i7cja.css';
import '../../css/u/uwo_1614e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="i15_i7cja"/><path class="uwo_1614e"/></g>`,
		"fallback": "kineticons:slash-duotone",
	});
}

export default Component;
