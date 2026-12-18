import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rw4qb5qhc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rw4qb5qhc"/><line x1="4" x2="8.5" y1="7.5" y2="7.5"/><line x1="15.5" x2="20" y1="7.5" y2="7.5"/></g>`,
		"fallback": "nodo:magnet",
	});
}

export default Component;
