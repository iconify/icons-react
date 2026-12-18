import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bdnzmt7qj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bdnzmt7qj"/><line x1="13.75" x2="16.25" y1="6.75" y2="9.25"/><line x1="12" x2="20" y1="20" y2="20"/></g>`,
		"fallback": "nodo:edit-line",
	});
}

export default Component;
