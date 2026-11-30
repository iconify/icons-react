import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bwd07qb-q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bwd07qb-q primary"/>`,
		"fallback": "iconaut:brain-off-duotone",
	});
}

export default Component;
