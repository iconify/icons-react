import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tp3zs5b8j.css';
import '../../css/x/x5adffybh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tp3zs5b8j"/><path class="x5adffybh"/></g>`,
		"fallback": "nodo:sugar-cube",
	});
}

export default Component;
