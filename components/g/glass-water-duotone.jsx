import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u2_viogkk.css';
import '../../css/j/jg8ys1bff.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="u2_viogkk"/><path class="u2_viogkk"/><path class="jg8ys1bff"/></g>`,
		"fallback": "kineticons:glass-water-duotone",
	});
}

export default Component;
