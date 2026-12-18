import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/min7h1r_u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="min7h1r_u"/><line x1="6" x2="9" y1="15" y2="15"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:credit-card-off",
	});
}

export default Component;
