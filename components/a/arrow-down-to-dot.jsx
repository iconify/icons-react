import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fv2w_ubel.css';
import '../../css/u/ucq0obcgb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="3.5" y2="14.5"/><path class="fv2w_ubel"/><circle class="ucq0obcgb"/></g>`,
		"fallback": "nodo:arrow-down-to-dot",
	});
}

export default Component;
