import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/el9r6qi5h.css';
import '../../css/t/t90dy08ro.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="el9r6qi5h"/><rect class="t90dy08ro"/></g>`,
		"fallback": "nodo:step-back",
	});
}

export default Component;
