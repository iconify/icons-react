import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fo0owig-j.css';
import '../../css/e/ev8n84hoi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fo0owig-j"/><line x1="3" x2="21" y1="10" y2="10"/><line x1="8" x2="8" y1="3" y2="7"/><line x1="16" x2="16" y1="3" y2="7"/><path class="ev8n84hoi"/><line x1="16.75" x2="18.39" y1="16.5" y2="21"/><line x1="13.5" x2="21" y1="21" y2="21"/></g>`,
		"fallback": "nodo:calendar-holiday",
	});
}

export default Component;
