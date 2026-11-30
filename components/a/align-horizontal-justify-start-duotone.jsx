import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ex24fbb-d.css';
import '../../css/u/u421qebjd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ex24fbb-d secondary"/><path class="primary u421qebjd"/></g>`,
		"fallback": "iconaut:align-horizontal-justify-start-duotone",
	});
}

export default Component;
