import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w9gj5bciq.css';
import '../../css/z/ze6sqvb6e.css';
import '../../css/j/jbj4_26xp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w9gj5bciq"/><path class="ze6sqvb6e"/><path class="jbj4_26xp"/></g>`,
		"fallback": "kineticons:star-check-duotone",
	});
}

export default Component;
