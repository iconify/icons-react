import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rgiblqn9j.css';
import '../../css/v/vk1ig9ysf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rgiblqn9j"/><path class="vk1ig9ysf"/></g>`,
		"fallback": "kineticons:letter-z-duotone",
	});
}

export default Component;
