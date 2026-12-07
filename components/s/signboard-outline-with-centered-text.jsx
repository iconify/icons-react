import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ykx43sb4v.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ykx43sb4v"/>`,
		"fallback": "pinhead:signboard-outline-with-centered-text",
	});
}

export default Component;
