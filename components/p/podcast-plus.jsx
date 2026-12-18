import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yvz9c8brq.css';
import '../../css/d/dueoc2baa.css';
import '../../css/d/du5ivbcjw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="yvz9c8brq"/><path class="dueoc2baa"/><path class="du5ivbcjw"/></g>`,
		"fallback": "nodo:podcast-plus",
	});
}

export default Component;
