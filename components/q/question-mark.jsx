import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i834r2yto.css';
import '../../css/u/ucq0obcgb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i834r2yto"/><circle class="ucq0obcgb"/></g>`,
		"fallback": "nodo:question-mark",
	});
}

export default Component;
