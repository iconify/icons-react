import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x3mwie0jc.css';
import '../../css/s/sa825szea.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x3mwie0jc"/><path class="sa825szea"/></g>`,
		"fallback": "nodo:contact-lens",
	});
}

export default Component;
