import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kruc0jbiv.css';
import '../../css/j/jqfhu4y-k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kruc0jbiv"/><path class="jqfhu4y-k"/></g>`,
		"fallback": "nodo:landslide",
	});
}

export default Component;
