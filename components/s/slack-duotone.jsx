import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w612cqi8j.css';
import '../../css/t/tmg6x0bvm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary w612cqi8j"/><path class="primary tmg6x0bvm"/></g>`,
		"fallback": "iconaut:slack-duotone",
	});
}

export default Component;
