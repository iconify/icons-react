import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uru0ifjob.css';
import '../../css/f/fdbog6bua.css';
import '../../css/q/qlwg0ojds.css';
import '../../css/r/rzpg6dbgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uru0ifjob"/><path class="fdbog6bua"/><circle class="qlwg0ojds"/><line x1="14" x2="17.5" y1="8" y2="8"/><path class="rzpg6dbgo"/></g>`,
		"fallback": "nodo:quiz-x",
	});
}

export default Component;
