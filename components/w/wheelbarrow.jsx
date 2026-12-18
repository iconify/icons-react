import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xe3penb0s.css';
import '../../css/y/y2mbagp7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xe3penb0s"/><circle class="y2mbagp7v"/><line x1="8.85" x2="21" y1="16.55" y2="12.5"/><line x1="16" x2="16" y1="14.17" y2="20.5"/></g>`,
		"fallback": "nodo:wheelbarrow",
	});
}

export default Component;
