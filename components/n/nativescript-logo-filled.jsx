import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cqw73sdsn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cqw73sdsn"/>`,
		"fallback": "kineticons:nativescript-logo-filled",
	});
}

export default Component;
