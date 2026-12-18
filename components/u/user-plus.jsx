import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-aluxb2e.css';
import '../../css/e/e1-zr6bnf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="y-aluxb2e"/><path class="e1-zr6bnf"/><line x1="18.5" x2="18.5" y1="7.5" y2="12.5"/><line x1="16" x2="21" y1="10" y2="10"/></g>`,
		"fallback": "nodo:user-plus",
	});
}

export default Component;
