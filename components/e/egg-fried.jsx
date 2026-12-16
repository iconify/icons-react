import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s4hojx1vy.css';
import '../../css/i/ivz3btbog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="s4hojx1vy"/><path class="ivz3btbog wm-a"/></g>`,
		"fallback": "withicons:egg-fried",
	});
}

export default Component;
