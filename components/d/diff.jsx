import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="12" x2="12" y1="3" y2="21"/><line x1="5.5" x2="9.5" y1="12" y2="12"/><line x1="14.5" x2="18.5" y1="12" y2="12"/><line x1="16.5" x2="16.5" y1="10" y2="14"/></g>`,
		"fallback": "nodo:diff",
	});
}

export default Component;
