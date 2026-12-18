import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/efpy6dbzr.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/h/h2xa0p5oa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="efpy6dbzr"/><circle class="k5cuun4bu"/><path class="h2xa0p5oa"/></g>`,
		"fallback": "nodo:cushion",
	});
}

export default Component;
