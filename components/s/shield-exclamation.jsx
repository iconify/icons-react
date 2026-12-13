import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nhqy-ubny.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nhqy-ubny"/>`,
		"fallback": "meteor-icons:shield-exclamation",
	});
}

export default Component;
