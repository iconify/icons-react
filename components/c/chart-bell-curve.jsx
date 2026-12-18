import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u-8h3m67h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u-8h3m67h"/><line x1="3" x2="21" y1="20.5" y2="20.5"/><line x1="12" x2="12" y1="9" y2="20.5"/></g>`,
		"fallback": "nodo:chart-bell-curve",
	});
}

export default Component;
