import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e5c23_8pi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e5c23_8pi"/>`,
		"fallback": "iconaut:circuit-breaker-solid",
	});
}

export default Component;
