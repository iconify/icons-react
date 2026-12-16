import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xo--2bc7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xo--2bc7u"/>`,
		"fallback": "withicons:message-circle-warning-gloss",
	});
}

export default Component;
