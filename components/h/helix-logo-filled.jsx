import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o1v1n8bqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o1v1n8bqs"/>`,
		"fallback": "kineticons:helix-logo-filled",
	});
}

export default Component;
