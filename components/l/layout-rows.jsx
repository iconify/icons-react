import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u3zw-6bvj.css';
import '../../css/r/ry6k-gb-s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="u3zw-6bvj"/><rect class="ry6k-gb-s"/></g>`,
		"fallback": "nodo:layout-rows",
	});
}

export default Component;
