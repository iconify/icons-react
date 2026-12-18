import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sg7e_8rld.css';
import '../../css/c/c5qsdcctg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sg7e_8rld"/><line x1="12" x2="12" y1="3.5" y2="10.25"/><path class="c5qsdcctg"/></g>`,
		"fallback": "nodo:pen-tool-minus",
	});
}

export default Component;
