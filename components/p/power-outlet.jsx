import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/e/ejdtw9bcl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="9.5" x2="9.5" y1="7.5" y2="11"/><line x1="14.5" x2="14.5" y1="7.5" y2="11"/><path class="ejdtw9bcl"/></g>`,
		"fallback": "nodo:power-outlet",
	});
}

export default Component;
