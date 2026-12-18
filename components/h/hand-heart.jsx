import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y00vtzbat.css';
import '../../css/n/ncfoqp6-g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y00vtzbat"/><path class="ncfoqp6-g"/></g>`,
		"fallback": "nodo:hand-heart",
	});
}

export default Component;
