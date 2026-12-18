import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/atm0hcbun.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="atm0hcbun"/><line x1="6.5" x2="17.5" y1="9" y2="9"/><line x1="6.5" x2="18.5" y1="14" y2="14"/></g>`,
		"fallback": "nodo:glitch",
	});
}

export default Component;
