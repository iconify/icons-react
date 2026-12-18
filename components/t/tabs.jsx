import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bxv4vubes.css';
import '../../css/c/c7-8x-_-k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bxv4vubes"/><path class="c7-8x-_-k"/></g>`,
		"fallback": "nodo:tabs",
	});
}

export default Component;
