import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/avmy4gisb.css';
import '../../css/q/qu_xg1bkk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="avmy4gisb"/><line x1="12" x2="12" y1="9" y2="12.75"/><circle class="qu_xg1bkk"/></g>`,
		"fallback": "nodo:alert-triangle",
	});
}

export default Component;
