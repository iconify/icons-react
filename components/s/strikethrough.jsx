import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ntmq36bit.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ntmq36bit"/>`,
		"fallback": "meteor-icons:strikethrough",
	});
}

export default Component;
