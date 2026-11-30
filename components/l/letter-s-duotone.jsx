import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dbv0mzvvw.css';
import '../../css/c/cba5vib6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dbv0mzvvw"/><path class="cba5vib6j"/></g>`,
		"fallback": "kineticons:letter-s-duotone",
	});
}

export default Component;
