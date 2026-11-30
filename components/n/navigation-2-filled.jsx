import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m9m6_8bis.css';
import '../../css/f/f4tzvj0te.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m9m6_8bis"/><path class="f4tzvj0te"/></g>`,
		"fallback": "kineticons:navigation-2-filled",
	});
}

export default Component;
