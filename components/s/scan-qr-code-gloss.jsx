import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c73sc9fpf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c73sc9fpf"/>`,
		"fallback": "withicons:scan-qr-code-gloss",
	});
}

export default Component;
