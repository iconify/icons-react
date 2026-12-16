import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e82x6acei.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e82x6acei"/>`,
		"fallback": "withicons:ticket-check-gloss",
	});
}

export default Component;
