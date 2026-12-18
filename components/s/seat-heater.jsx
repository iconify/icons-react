import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u9tm4pqzh.css';
import '../../css/a/axh674r-a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u9tm4pqzh"/><line x1="5.75" x2="7.75" y1="4.25" y2="4.25"/><path class="axh674r-a"/></g>`,
		"fallback": "nodo:seat-heater",
	});
}

export default Component;
