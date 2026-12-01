import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f8-w3ebgj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f8-w3ebgj"/>`,
		"fallback": "tabler:opacity-filled",
	});
}

export default Component;
