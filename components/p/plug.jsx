import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ofmswczdf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ofmswczdf"/><line x1="9" x2="9" y1="7" y2="3"/><line x1="15" x2="15" y1="7" y2="3"/><line x1="12" x2="12" y1="16.5" y2="21"/></g>`,
		"fallback": "nodo:plug",
	});
}

export default Component;
