import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h1_wgjbel.css';
import '../../css/d/dilyx4bal.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h1_wgjbel"/><circle class="dilyx4bal"/><line x1="10.6" x2="13.4" y1="4.1" y2="6.9"/><line x1="13.4" x2="10.6" y1="4.1" y2="6.9"/><line x1="10" x2="10" y1="16.75" y2="21.25"/><line x1="13.5" x2="13.5" y1="17.75" y2="20.25"/></g>`,
		"fallback": "nodo:electric-circuit",
	});
}

export default Component;
