import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d1oevjsyv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d1oevjsyv"/><line x1="8.5" x2="15.5" y1="20" y2="20"/></g>`,
		"fallback": "nodo:caps-lock",
	});
}

export default Component;
