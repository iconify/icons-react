import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l4za8ujll.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l4za8ujll"/>`,
		"fallback": "kineticons:camunda-logo-filled",
	});
}

export default Component;
