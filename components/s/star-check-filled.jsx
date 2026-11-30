import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pdhv9ob1k.css';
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
		"content": `<g class="dt0cm9dhy"><path class="pdhv9ob1k"/><path class="ze6sqvb6e"/><path class="jbj4_26xp"/></g>`,
		"fallback": "kineticons:star-check-filled",
	});
}

export default Component;
