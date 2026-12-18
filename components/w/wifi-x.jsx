import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a96v8otex.css';
import '../../css/p/p2d9apb9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a96v8otex"/><path class="p2d9apb9u"/></g>`,
		"fallback": "nodo:wifi-x",
	});
}

export default Component;
