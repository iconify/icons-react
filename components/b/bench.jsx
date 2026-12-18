import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yhq_83wdv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="5" x2="19" y1="4.5" y2="4.5"/><line x1="5" x2="19" y1="8" y2="8"/><path class="yhq_83wdv"/></g>`,
		"fallback": "nodo:bench",
	});
}

export default Component;
