import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j-mz79bsi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j-mz79bsi"/>`,
		"fallback": "tabler:mood-tongue-wink-2-filled",
	});
}

export default Component;
