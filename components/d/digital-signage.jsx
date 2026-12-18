import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pkxqlloxb.css';
import '../../css/o/o224uh4tz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="pkxqlloxb"/><line x1="9" x2="15" y1="7.5" y2="7.5"/><line x1="9" x2="13" y1="11" y2="11"/><path class="o224uh4tz"/></g>`,
		"fallback": "nodo:digital-signage",
	});
}

export default Component;
