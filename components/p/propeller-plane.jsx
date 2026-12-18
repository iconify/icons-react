import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n2xha9bsb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n2xha9bsb"/><line x1="8.5" x2="15.5" y1="3.5" y2="3.5"/><line x1="12" x2="12" y1="3.5" y2="6.5"/></g>`,
		"fallback": "nodo:propeller-plane",
	});
}

export default Component;
