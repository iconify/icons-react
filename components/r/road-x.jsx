import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cksciobbc.css';
import '../../css/r/rzpg6dbgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="8.5" y1="21" y2="3"/><path class="cksciobbc"/><line x1="12" x2="12" y1="3.5" y2="5.5"/><line x1="12" x2="12" y1="9" y2="12"/><path class="rzpg6dbgo"/></g>`,
		"fallback": "nodo:road-x",
	});
}

export default Component;
