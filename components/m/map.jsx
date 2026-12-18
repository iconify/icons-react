import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qtn0x5ecf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qtn0x5ecf"/><line x1="9" x2="9" y1="4" y2="17.5"/><line x1="15" x2="15" y1="6.5" y2="20"/></g>`,
		"fallback": "nodo:map",
	});
}

export default Component;
