import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l3m287-0a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l3m287-0a"/><line x1="15.25" x2="17.5" y1="6.25" y2="2.75"/></g>`,
		"fallback": "nodo:milkshake",
	});
}

export default Component;
