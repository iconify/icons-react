import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gopfbgj7b.css';
import '../../css/o/o_zsisz7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gopfbgj7b"/><path class="o_zsisz7e"/></g>`,
		"fallback": "nodo:smart-display",
	});
}

export default Component;
