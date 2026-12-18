import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jzc7xyboi.css';
import '../../css/a/abnkn912c.css';
import '../../css/p/p871-uwix.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jzc7xyboi"/><path class="abnkn912c"/><line x1="10.5" x2="10.5" y1="13.5" y2="21"/><path class="p871-uwix"/></g>`,
		"fallback": "nodo:ai-model",
	});
}

export default Component;
