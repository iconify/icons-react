import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="12.5" y2="21"/><line x1="12" x2="6.5" y1="12.5" y2="5"/><line x1="12" x2="17.5" y1="12.5" y2="5"/><line x1="7.5" x2="3.75" y1="12" y2="7"/><line x1="16.5" x2="20.25" y1="12" y2="7"/></g>`,
		"fallback": "nodo:antibody",
	});
}

export default Component;
