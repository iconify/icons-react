import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uru0ifjob.css';
import '../../css/f/fdbog6bua.css';
import '../../css/q/qlwg0ojds.css';
import '../../css/h/hgmq58j-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uru0ifjob"/><path class="fdbog6bua"/><circle class="qlwg0ojds"/><line x1="14" x2="17.5" y1="8" y2="8"/><path class="hgmq58j-w"/></g>`,
		"fallback": "nodo:quiz-check",
	});
}

export default Component;
