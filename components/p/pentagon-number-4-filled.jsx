import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u2ad82ben.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u2ad82ben"/>`,
		"fallback": "tabler:pentagon-number-4-filled",
	});
}

export default Component;
