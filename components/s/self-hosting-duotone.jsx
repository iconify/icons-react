import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/txzy55brd.css';
import '../../css/t/trld7b9yq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary txzy55brd"/><path class="primary trld7b9yq"/></g>`,
		"fallback": "iconaut:self-hosting-duotone",
	});
}

export default Component;
