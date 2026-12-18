import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ahbj8gbnp.css';
import '../../css/v/v7iiuztbw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ahbj8gbnp"/><path class="v7iiuztbw"/></g>`,
		"fallback": "nodo:garlic",
	});
}

export default Component;
