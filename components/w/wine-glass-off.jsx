import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ebt-ah0yg.css';
import '../../css/k/k4x9xzbks.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ebt-ah0yg"/><line x1="8" x2="16" y1="20.75" y2="20.75"/><path class="k4x9xzbks"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:wine-glass-off",
	});
}

export default Component;
