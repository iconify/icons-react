import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m6z9rbq8m.css';
import '../../css/t/t34m-2b_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m6z9rbq8m"/><path class="t34m-2b_e"/></g>`,
		"fallback": "nodo:blood-donation",
	});
}

export default Component;
