import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/uqdmgobil.css';
import '../../css/u/uijbll8ll.css';
import '../../css/q/q0uneeb1c.css';
import '../../css/m/m65i-q5zt.css';
import '../../css/c/cat9v645n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="uqdmgobil wm-shadow"/><path class="uijbll8ll"/><path class="q0uneeb1c"/><path class="m65i-q5zt"/><path class="cat9v645n"/></g>`,
		"fallback": "withicons-retro:person-dancing",
	});
}

export default Component;
