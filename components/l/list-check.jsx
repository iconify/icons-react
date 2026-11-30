import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zpqeanbke.css';
import '../../css/m/mhc0t8j4j.css';
import '../../css/d/d1rrxjb6g.css';
import '../../css/j/jbj4_26xp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zpqeanbke"/><path class="mhc0t8j4j"/><path class="d1rrxjb6g"/><path class="jbj4_26xp"/></g>`,
		"fallback": "kineticons:list-check",
	});
}

export default Component;
