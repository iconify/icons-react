import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p_cj95bjo.css';
import '../../css/d/da4c01n0s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="p_cj95bjo"/><path class="da4c01n0s"/></g>`,
		"fallback": "nodo:girl",
	});
}

export default Component;
