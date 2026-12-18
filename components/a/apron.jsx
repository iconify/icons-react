import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xxko20bii.css';
import '../../css/c/c86wj3bxr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xxko20bii"/><path class="c86wj3bxr"/></g>`,
		"fallback": "nodo:apron",
	});
}

export default Component;
