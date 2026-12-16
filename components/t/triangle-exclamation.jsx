import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gt833nblu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gt833nblu"/>`,
		"fallback": "meteor-icons:triangle-exclamation",
	});
}

export default Component;
