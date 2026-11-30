import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ig6p1kboi.css';
import '../../css/f/fu0tjtnba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ig6p1kboi"/><path class="ig6p1kboi"/><path class="fu0tjtnba"/></g>`,
		"fallback": "kineticons:send-duotone",
	});
}

export default Component;
