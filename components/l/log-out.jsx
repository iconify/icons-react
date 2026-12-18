import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h4wp4kbia.css';
import '../../css/s/s8yrwrbjw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h4wp4kbia"/><line x1="9.5" x2="20.5" y1="12" y2="12"/><path class="s8yrwrbjw"/></g>`,
		"fallback": "nodo:log-out",
	});
}

export default Component;
