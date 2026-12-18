import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/o/o5__hii-l.css';
import '../../css/k/kqif1gbrr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="k5cuun4bu"/><circle class="o5__hii-l"/><path class="kqif1gbrr"/></g>`,
		"fallback": "nodo:hotspot",
	});
}

export default Component;
