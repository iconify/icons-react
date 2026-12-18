import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w5z-n69gu.css';
import '../../css/p/p0gi_0bew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w5z-n69gu"/><path class="p0gi_0bew"/></g>`,
		"fallback": "nodo:sticky-note",
	});
}

export default Component;
