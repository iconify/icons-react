import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h3lqqcckl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h3lqqcckl"/><line x1="12" x2="12" y1="2.75" y2="5"/><line x1="9.5" x2="14.5" y1="2.75" y2="2.75"/><line x1="7" x2="17" y1="13" y2="13"/></g>`,
		"fallback": "nodo:gas-cylinder",
	});
}

export default Component;
