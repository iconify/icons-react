import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j-dd_18eq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j-dd_18eq"/>`,
		"fallback": "tabler:rosette-number-1-filled",
	});
}

export default Component;
