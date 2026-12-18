import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zdgim0qyg.css';
import '../../css/r/rupuk6bxu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="zdgim0qyg"/><line x1="7" x2="17" y1="5.75" y2="5.75"/><path class="rupuk6bxu"/></g>`,
		"fallback": "nodo:razor",
	});
}

export default Component;
